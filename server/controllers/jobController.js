import Job from "../models/Job.js";
import Application from "../models/Application.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createJob = asyncHandler(async (req, res) => {
  req.body.postedBy = req.user._id;

  const job = await Job.create(req.body);
  await job.populate("company", "companyName logo");

  return ApiResponse.created(res, { job }, "Job posted successfully");
});

export const getJobs = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  const filter = { isActive: true };

  if (req.query.search) {
    filter.$text = { $search: req.query.search };
  }

  if (req.query.location) {
    filter.location = { $regex: req.query.location, $options: "i" };
  }

  if (req.query.employmentType) {
    filter.employmentType = req.query.employmentType;
  }

  if (req.query.experience) {
    filter.experience = req.query.experience;
  }

  if (req.query.salaryMin) {
    filter["salary.min"] = { $gte: parseInt(req.query.salaryMin) };
  }

  if (req.query.salaryMax) {
    filter["salary.max"] = { $lte: parseInt(req.query.salaryMax) };
  }

  if (req.query.skills) {
    const skills = req.query.skills.split(",").map((s) => s.trim());
    filter.skills = { $in: skills };
  }

  const sortOptions = {};
  switch (req.query.sort) {
    case "salary":
      sortOptions["salary.max"] = -1;
      break;
    case "oldest":
      sortOptions.createdAt = 1;
      break;
    default:
      sortOptions.createdAt = -1;
  }

  const [jobs, total] = await Promise.all([
    Job.find(filter)
      .populate("company", "companyName logo location")
      .populate("postedBy", "name")
      .skip(skip)
      .limit(limit)
      .sort(sortOptions),
    Job.countDocuments(filter),
  ]);

  return ApiResponse.success(res, {
    jobs,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

export const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
    .populate("company")
    .populate("postedBy", "name email");

  if (!job) {
    return ApiResponse.notFound(res, "Job not found");
  }

  return ApiResponse.success(res, { job });
});

export const updateJob = asyncHandler(async (req, res) => {
  let job = await Job.findById(req.params.id);

  if (!job) {
    return ApiResponse.notFound(res, "Job not found");
  }

  if (job.postedBy.toString() !== req.user._id.toString()) {
    return ApiResponse.forbidden(res, "Not authorized to update this job");
  }

  job = await Job.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate("company", "companyName logo");

  return ApiResponse.success(res, { job }, "Job updated successfully");
});

export const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    return ApiResponse.notFound(res, "Job not found");
  }

  if (job.postedBy.toString() !== req.user._id.toString()) {
    return ApiResponse.forbidden(res, "Not authorized to delete this job");
  }

  await Application.deleteMany({ job: job._id });
  await Job.findByIdAndDelete(req.params.id);

  return ApiResponse.success(res, null, "Job deleted successfully");
});

export const getMyJobs = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const [jobs, total] = await Promise.all([
    Job.find({ postedBy: req.user._id })
      .populate("company", "companyName logo")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Job.countDocuments({ postedBy: req.user._id }),
  ]);

  return ApiResponse.success(res, {
    jobs,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

export const getJobStats = asyncHandler(async (req, res) => {
  const totalJobs = await Job.countDocuments({ postedBy: req.user._id });
  const activeJobs = await Job.countDocuments({
    postedBy: req.user._id,
    isActive: true,
  });

  const totalApplications = await Application.countDocuments({
    job: { $in: await Job.find({ postedBy: req.user._id }).distinct("_id") },
  });

  const applicationsByStatus = await Application.aggregate([
    {
      $lookup: {
        from: "jobs",
        localField: "job",
        foreignField: "_id",
        as: "jobData",
      },
    },
    { $unwind: "$jobData" },
    { $match: { "jobData.postedBy": req.user._id } },
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const monthlyApplications = await Application.aggregate([
    {
      $lookup: {
        from: "jobs",
        localField: "job",
        foreignField: "_id",
        as: "jobData",
      },
    },
    { $unwind: "$jobData" },
    { $match: { "jobData.postedBy": req.user._id } },
    {
      $group: {
        _id: {
          month: { $month: "$createdAt" },
          year: { $year: "$createdAt" },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
    { $limit: 12 },
  ]);

  return ApiResponse.success(res, {
    totalJobs,
    activeJobs,
    totalApplications,
    applicationsByStatus,
    monthlyApplications,
  });
});

export const getFeaturedJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ isActive: true })
    .populate("company", "companyName logo location")
    .sort({ applicationsCount: -1, createdAt: -1 })
    .limit(6);

  return ApiResponse.success(res, { jobs });
});

export const getStats = asyncHandler(async (req, res) => {
  const [totalJobs, totalCompanies, totalCandidates] = await Promise.all([
    Job.countDocuments({ isActive: true }),
    (await import("../models/Company.js")).default.countDocuments(),
    (await import("../models/User.js")).default.countDocuments({ role: "candidate" }),
  ]);

  return ApiResponse.success(res, {
    totalJobs,
    totalCompanies,
    totalCandidates,
  });
});

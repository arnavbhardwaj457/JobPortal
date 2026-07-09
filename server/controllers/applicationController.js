import Application from "../models/Application.js";
import Job from "../models/Job.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const applyToJob = asyncHandler(async (req, res) => {
  const { job: jobId, coverLetter } = req.body;

  const job = await Job.findById(jobId);
  if (!job) {
    return ApiResponse.notFound(res, "Job not found");
  }

  if (!job.isActive) {
    return ApiResponse.badRequest(res, "This job is no longer accepting applications");
  }

  const existingApplication = await Application.findOne({
    job: jobId,
    candidate: req.user._id,
  });

  if (existingApplication) {
    return ApiResponse.badRequest(res, "You have already applied to this job");
  }

  const user = await (await import("../models/User.js")).default.findById(req.user._id);
  if (!user.resume?.url) {
    return ApiResponse.badRequest(res, "Please upload your resume before applying");
  }

  const application = await Application.create({
    job: jobId,
    candidate: req.user._id,
    resume: user.resume,
    coverLetter,
  });

  await Job.findByIdAndUpdate(jobId, { $inc: { applicationsCount: 1 } });

  return ApiResponse.created(
    res,
    { application },
    "Application submitted successfully"
  );
});

export const getMyApplications = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { candidate: req.user._id };
  if (req.query.status) {
    filter.status = req.query.status;
  }

  const [applications, total] = await Promise.all([
    Application.find(filter)
      .populate({
        path: "job",
        populate: { path: "company", select: "companyName logo" },
      })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Application.countDocuments(filter),
  ]);

  return ApiResponse.success(res, {
    applications,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

export const getJobApplications = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.jobId);

  if (!job) {
    return ApiResponse.notFound(res, "Job not found");
  }

  if (job.postedBy.toString() !== req.user._id.toString()) {
    return ApiResponse.forbidden(res, "Not authorized to view these applications");
  }

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { job: req.params.jobId };
  if (req.query.status) {
    filter.status = req.query.status;
  }

  const [applications, total] = await Promise.all([
    Application.find(filter)
      .populate("candidate", "name email phone skills profileImage resume")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Application.countDocuments(filter),
  ]);

  return ApiResponse.success(res, {
    applications,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id).populate("job");

  if (!application) {
    return ApiResponse.notFound(res, "Application not found");
  }

  if (application.job.postedBy.toString() !== req.user._id.toString()) {
    return ApiResponse.forbidden(res, "Not authorized to update this application");
  }

  application.status = req.body.status;
  await application.save();

  return ApiResponse.success(
    res,
    { application },
    `Application ${req.body.status} successfully`
  );
});

export const getApplicationStats = asyncHandler(async (req, res) => {
  const stats = await Application.aggregate([
    { $match: { candidate: req.user._id } },
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const totalApplied = await Application.countDocuments({
    candidate: req.user._id,
  });

  return ApiResponse.success(res, { stats, totalApplied });
});

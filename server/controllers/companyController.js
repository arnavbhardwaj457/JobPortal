import Company from "../models/Company.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../services/uploadService.js";

export const createCompany = asyncHandler(async (req, res) => {
  const existingCompany = await Company.findOne({ owner: req.user._id });
  if (existingCompany) {
    return ApiResponse.badRequest(res, "You already have a company profile");
  }

  req.body.owner = req.user._id;
  const company = await Company.create(req.body);

  return ApiResponse.created(res, { company }, "Company created successfully");
});

export const getCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id).populate(
    "owner",
    "name email"
  );

  if (!company) {
    return ApiResponse.notFound(res, "Company not found");
  }

  return ApiResponse.success(res, { company });
});

export const getMyCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ owner: req.user._id });

  if (!company) {
    return ApiResponse.notFound(res, "You haven't created a company yet");
  }

  return ApiResponse.success(res, { company });
});

export const updateCompany = asyncHandler(async (req, res) => {
  let company = await Company.findOne({ owner: req.user._id });

  if (!company) {
    return ApiResponse.notFound(res, "Company not found");
  }

  const allowedFields = [
    "companyName",
    "website",
    "description",
    "industry",
    "location",
    "employeeCount",
  ];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  company = await Company.findByIdAndUpdate(company._id, updates, {
    new: true,
    runValidators: true,
  });

  return ApiResponse.success(res, { company }, "Company updated successfully");
});

export const uploadCompanyLogo = asyncHandler(async (req, res) => {
  if (!req.file) {
    return ApiResponse.badRequest(res, "Please upload an image");
  }

  const company = await Company.findOne({ owner: req.user._id });
  if (!company) {
    return ApiResponse.notFound(res, "Company not found");
  }

  if (company.logo?.publicId) {
    await deleteFromCloudinary(company.logo.publicId);
  }

  const result = await uploadToCloudinary(req.file.buffer, "logos");
  company.logo = { url: result.url, publicId: result.publicId };
  await company.save();

  return ApiResponse.success(res, { logo: company.logo }, "Logo uploaded successfully");
});

export const getAllCompanies = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const [companies, total] = await Promise.all([
    Company.find()
      .populate("owner", "name")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Company.countDocuments(),
  ]);

  return ApiResponse.success(res, {
    companies,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

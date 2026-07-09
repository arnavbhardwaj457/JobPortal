import User from "../models/User.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../services/uploadService.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate("bookmarks");
  const profileCompletion = user.getProfileCompletion();

  return ApiResponse.success(res, {
    user: { ...user.toObject(), profileCompletion },
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = [
    "name",
    "phone",
    "location",
    "bio",
    "skills",
    "education",
    "experience",
  ];

  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  });

  const profileCompletion = user.getProfileCompletion();

  return ApiResponse.success(
    res,
    { user: { ...user.toObject(), profileCompletion } },
    "Profile updated successfully"
  );
});

export const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    return ApiResponse.badRequest(res, "Please upload a PDF file");
  }

  const user = await User.findById(req.user._id);

  if (user.resume?.publicId) {
    await deleteFromCloudinary(user.resume.publicId, "raw");
  }

  const result = await uploadToCloudinary(req.file.buffer, "resumes", "raw");

  user.resume = { url: result.url, publicId: result.publicId };
  await user.save();

  return ApiResponse.success(res, { resume: user.resume }, "Resume uploaded successfully");
});

export const uploadProfileImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    return ApiResponse.badRequest(res, "Please upload an image");
  }

  const user = await User.findById(req.user._id);

  if (user.profileImage?.publicId) {
    await deleteFromCloudinary(user.profileImage.publicId);
  }

  const result = await uploadToCloudinary(req.file.buffer, "avatars");

  user.profileImage = { url: result.url, publicId: result.publicId };
  await user.save();

  return ApiResponse.success(
    res,
    { profileImage: user.profileImage },
    "Profile image uploaded successfully"
  );
});

export const getBookmarks = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate({
    path: "bookmarks",
    populate: { path: "company", select: "companyName logo" },
  });

  return ApiResponse.success(res, { bookmarks: user.bookmarks });
});

export const toggleBookmark = asyncHandler(async (req, res) => {
  const { jobId } = req.params;
  const user = await User.findById(req.user._id);

  const bookmarkIndex = user.bookmarks.indexOf(jobId);
  let message;

  if (bookmarkIndex > -1) {
    user.bookmarks.splice(bookmarkIndex, 1);
    message = "Job removed from bookmarks";
  } else {
    user.bookmarks.push(jobId);
    message = "Job bookmarked successfully";
  }

  await user.save();
  return ApiResponse.success(res, { bookmarks: user.bookmarks }, message);
});

export const addRecentlyViewed = asyncHandler(async (req, res) => {
  const { jobId } = req.params;
  const user = await User.findById(req.user._id);

  user.recentlyViewed = user.recentlyViewed.filter(
    (id) => id.toString() !== jobId
  );
  user.recentlyViewed.unshift(jobId);

  if (user.recentlyViewed.length > 10) {
    user.recentlyViewed = user.recentlyViewed.slice(0, 10);
  }

  await user.save();
  return ApiResponse.success(res, null, "Added to recently viewed");
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.role) filter.role = req.query.role;

  const [users, total] = await Promise.all([
    User.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
    User.countDocuments(filter),
  ]);

  return ApiResponse.success(res, {
    users,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

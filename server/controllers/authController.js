import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const sendTokenResponse = (user, statusCode, res, message) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in environment variables");
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });

  const options = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  };

  res.cookie("token", token, options);

  const userData = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    profileImage: user.profileImage,
  };

  if (statusCode === 201) {
    return ApiResponse.created(res, { user: userData, token }, message);
  }
  return ApiResponse.success(res, { user: userData, token }, message);
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return ApiResponse.badRequest(res, "Email already registered");
  }

  const user = await User.create({ name, email, password, role });
  return sendTokenResponse(user, 201, res, "Registration successful");
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return ApiResponse.unauthorized(res, "Invalid email or password");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return ApiResponse.unauthorized(res, "Invalid email or password");
  }

  return sendTokenResponse(user, 200, res, "Login successful");
});

export const logout = asyncHandler(async (req, res) => {
  res.cookie("token", "none", {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  
  return ApiResponse.success(res, {}, "Logged out successfully");
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate("bookmarks");
  const profileCompletion = user.getProfileCompletion();

  return ApiResponse.success(res, {
    user: { ...user.toObject(), profileCompletion },
  });
});

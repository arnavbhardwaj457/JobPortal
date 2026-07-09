import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return ApiResponse.badRequest(res, "Email already registered");
  }

  const user = await User.create({ name, email, password, role });
  const token = generateToken(user._id);

  const userData = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  return ApiResponse.created(res, { user: userData, token }, "Registration successful");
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

  const token = generateToken(user._id);

  const userData = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    profileImage: user.profileImage,
  };

  return ApiResponse.success(res, { user: userData, token }, "Login successful");
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate("bookmarks");
  const profileCompletion = user.getProfileCompletion();

  return ApiResponse.success(res, {
    user: { ...user.toObject(), profileCompletion },
  });
});

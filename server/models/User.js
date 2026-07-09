import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const educationSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  field: { type: String },
  startYear: { type: Number },
  endYear: { type: Number },
});

const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  startDate: { type: Date },
  endDate: { type: Date },
  current: { type: Boolean, default: false },
  description: { type: String },
});

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: 50,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ["candidate", "recruiter", "admin"],
      default: "candidate",
    },
    phone: { type: String },
    location: { type: String },
    bio: { type: String, maxlength: 500 },
    skills: [{ type: String }],
    education: [educationSchema],
    experience: [experienceSchema],
    resume: {
      url: { type: String },
      publicId: { type: String },
    },
    profileImage: {
      url: { type: String },
      publicId: { type: String },
    },
    bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
    recentlyViewed: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.getProfileCompletion = function () {
  const fields = [
    this.name,
    this.email,
    this.phone,
    this.location,
    this.bio,
    this.skills?.length > 0,
    this.education?.length > 0,
    this.experience?.length > 0,
    this.resume?.url,
    this.profileImage?.url,
  ];
  const completed = fields.filter(Boolean).length;
  return Math.round((completed / fields.length) * 100);
};

const User = mongoose.model("User", userSchema);
export default User;

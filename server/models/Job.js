import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: 100,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
    },
    salary: {
      min: { type: Number },
      max: { type: Number },
    },
    experience: {
      type: String,
      required: [true, "Experience level is required"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      maxlength: 5000,
    },
    requirements: [{ type: String }],
    skills: [{ type: String }],
    employmentType: {
      type: String,
      enum: ["full-time", "part-time", "internship", "contract", "remote"],
      required: true,
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    applicationsCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

jobSchema.index({ title: "text", skills: "text" });
jobSchema.index({ location: 1 });
jobSchema.index({ employmentType: 1 });
jobSchema.index({ createdAt: -1 });
jobSchema.index({ postedBy: 1 });

const Job = mongoose.model("Job", jobSchema);
export default Job;

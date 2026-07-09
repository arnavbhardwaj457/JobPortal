import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: 100,
    },
    logo: {
      url: { type: String },
      publicId: { type: String },
    },
    website: { type: String },
    description: {
      type: String,
      maxlength: 1000,
    },
    industry: { type: String },
    location: { type: String },
    employeeCount: { type: String },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Company = mongoose.model("Company", companySchema);
export default Company;

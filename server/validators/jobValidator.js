import { body } from "express-validator";

export const createJobValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Job title is required")
    .isLength({ max: 100 })
    .withMessage("Title must be less than 100 characters"),
  body("company").notEmpty().withMessage("Company is required"),
  body("location").trim().notEmpty().withMessage("Location is required"),
  body("experience").trim().notEmpty().withMessage("Experience level is required"),
  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ max: 5000 })
    .withMessage("Description must be less than 5000 characters"),
  body("employmentType")
    .notEmpty()
    .withMessage("Employment type is required")
    .isIn(["full-time", "part-time", "internship", "contract", "remote"])
    .withMessage("Invalid employment type"),
  body("skills").optional().isArray().withMessage("Skills must be an array"),
  body("requirements")
    .optional()
    .isArray()
    .withMessage("Requirements must be an array"),
  body("salary.min")
    .optional()
    .isNumeric()
    .withMessage("Minimum salary must be a number"),
  body("salary.max")
    .optional()
    .isNumeric()
    .withMessage("Maximum salary must be a number"),
];

export const updateJobValidator = [
  body("title")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Title must be less than 100 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 5000 })
    .withMessage("Description must be less than 5000 characters"),
  body("employmentType")
    .optional()
    .isIn(["full-time", "part-time", "internship", "contract", "remote"])
    .withMessage("Invalid employment type"),
];

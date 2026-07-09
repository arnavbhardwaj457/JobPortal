import { body } from "express-validator";

export const applyValidator = [
  body("job").notEmpty().withMessage("Job ID is required"),
  body("coverLetter")
    .optional()
    .isLength({ max: 2000 })
    .withMessage("Cover letter must be less than 2000 characters"),
];

export const updateStatusValidator = [
  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["pending", "reviewed", "accepted", "rejected"])
    .withMessage("Invalid status"),
];

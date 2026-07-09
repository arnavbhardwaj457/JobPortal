import { body } from "express-validator";

export const createCompanyValidator = [
  body("companyName")
    .trim()
    .notEmpty()
    .withMessage("Company name is required")
    .isLength({ max: 100 })
    .withMessage("Company name must be less than 100 characters"),
  body("website").optional().isURL().withMessage("Please provide a valid URL"),
  body("description")
    .optional()
    .isLength({ max: 1000 })
    .withMessage("Description must be less than 1000 characters"),
];

export const updateCompanyValidator = [
  body("companyName")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Company name must be less than 100 characters"),
  body("website").optional().isURL().withMessage("Please provide a valid URL"),
  body("description")
    .optional()
    .isLength({ max: 1000 })
    .withMessage("Description must be less than 1000 characters"),
];

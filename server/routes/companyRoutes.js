import { Router } from "express";
import {
  createCompany,
  getCompany,
  getMyCompany,
  updateCompany,
  uploadCompanyLogo,
  getAllCompanies,
} from "../controllers/companyController.js";
import {
  createCompanyValidator,
  updateCompanyValidator,
} from "../validators/companyValidator.js";
import validate from "../middleware/validate.js";
import { protect, authorize } from "../middleware/auth.js";
import { uploadImage } from "../middleware/upload.js";

const router = Router();

router.get("/", getAllCompanies);
router.get("/:id", getCompany);

router.use(protect);
router.use(authorize("recruiter"));

router.post("/", createCompanyValidator, validate, createCompany);
router.get("/me/profile", getMyCompany);
router.put("/", updateCompanyValidator, validate, updateCompany);
router.post("/logo", uploadImage.single("logo"), uploadCompanyLogo);

export default router;

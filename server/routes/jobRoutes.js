import { Router } from "express";
import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
  getJobStats,
  getFeaturedJobs,
  getStats,
} from "../controllers/jobController.js";
import { createJobValidator, updateJobValidator } from "../validators/jobValidator.js";
import validate from "../middleware/validate.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.get("/", getJobs);
router.get("/featured", getFeaturedJobs);
router.get("/stats", getStats);
router.get("/:id", getJobById);

router.use(protect);

router.post(
  "/",
  authorize("recruiter"),
  createJobValidator,
  validate,
  createJob
);
router.put(
  "/:id",
  authorize("recruiter"),
  updateJobValidator,
  validate,
  updateJob
);
router.delete("/:id", authorize("recruiter"), deleteJob);
router.get("/me/posted", authorize("recruiter"), getMyJobs);
router.get("/me/stats", authorize("recruiter"), getJobStats);

export default router;

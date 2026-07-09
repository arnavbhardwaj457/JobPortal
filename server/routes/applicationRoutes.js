import { Router } from "express";
import {
  applyToJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
  getApplicationStats,
} from "../controllers/applicationController.js";
import {
  applyValidator,
  updateStatusValidator,
} from "../validators/applicationValidator.js";
import validate from "../middleware/validate.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.use(protect);

router.post("/", authorize("candidate"), applyValidator, validate, applyToJob);
router.get("/me", authorize("candidate"), getMyApplications);
router.get("/stats", authorize("candidate"), getApplicationStats);
router.get(
  "/job/:jobId",
  authorize("recruiter"),
  getJobApplications
);
router.put(
  "/:id/status",
  authorize("recruiter"),
  updateStatusValidator,
  validate,
  updateApplicationStatus
);

export default router;

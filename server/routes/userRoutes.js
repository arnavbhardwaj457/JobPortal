import { Router } from "express";
import {
  getProfile,
  updateProfile,
  uploadResume,
  uploadProfileImage,
  getBookmarks,
  toggleBookmark,
  addRecentlyViewed,
  getAllUsers,
} from "../controllers/userController.js";
import { protect, authorize } from "../middleware/auth.js";
import { uploadResume as uploadResumeMiddleware, uploadImage } from "../middleware/upload.js";

const router = Router();

router.use(protect);

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.post("/resume", uploadResumeMiddleware.single("resume"), uploadResume);
router.post("/avatar", uploadImage.single("avatar"), uploadProfileImage);
router.get("/bookmarks", getBookmarks);
router.put("/bookmarks/:jobId", toggleBookmark);
router.put("/recently-viewed/:jobId", addRecentlyViewed);

router.get("/", authorize("admin"), getAllUsers);

export default router;

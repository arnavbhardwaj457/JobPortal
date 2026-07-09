import multer from "multer";
import {
  MAX_RESUME_SIZE,
  MAX_IMAGE_SIZE,
  ALLOWED_RESUME_TYPES,
  ALLOWED_IMAGE_TYPES,
} from "../utils/constants.js";

const storage = multer.memoryStorage();

const createFileFilter = (allowedTypes) => {
  return (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file type. Allowed: ${allowedTypes.join(", ")}`), false);
    }
  };
};

export const uploadResume = multer({
  storage,
  limits: { fileSize: MAX_RESUME_SIZE },
  fileFilter: createFileFilter(ALLOWED_RESUME_TYPES),
});

export const uploadImage = multer({
  storage,
  limits: { fileSize: MAX_IMAGE_SIZE },
  fileFilter: createFileFilter(ALLOWED_IMAGE_TYPES),
});

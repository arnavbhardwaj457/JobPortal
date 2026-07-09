export const USER_ROLES = {
  CANDIDATE: "candidate",
  RECRUITER: "recruiter",
  ADMIN: "admin",
};

export const APPLICATION_STATUS = {
  PENDING: "pending",
  REVIEWED: "reviewed",
  ACCEPTED: "accepted",
  REJECTED: "rejected",
};

export const EMPLOYMENT_TYPES = {
  FULL_TIME: "full-time",
  PART_TIME: "part-time",
  INTERNSHIP: "internship",
  CONTRACT: "contract",
  REMOTE: "remote",
};

export const MAX_RESUME_SIZE = 5 * 1024 * 1024;
export const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

export const ALLOWED_RESUME_TYPES = ["application/pdf"];
export const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];

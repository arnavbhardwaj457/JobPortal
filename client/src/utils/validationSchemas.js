import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters").max(50),
    email: z.string().email("Please enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    role: z.enum(["candidate", "recruiter"]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().max(500, "Bio must be less than 500 characters").optional(),
  skills: z.array(z.string()).optional(),
});

export const jobSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  company: z.string().min(1, "Company is required"),
  location: z.string().min(1, "Location is required"),
  experience: z.string().min(1, "Experience level is required"),
  description: z.string().min(50, "Description must be at least 50 characters").max(5000),
  employmentType: z.enum(["full-time", "part-time", "internship", "contract", "remote"]),
  skills: z.array(z.string()).optional(),
  requirements: z.array(z.string()).optional(),
  salaryMin: z.string().optional(),
  salaryMax: z.string().optional(),
});

export const companySchema = z.object({
  companyName: z.string().min(2, "Company name is required").max(100),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  description: z.string().max(1000).optional(),
  industry: z.string().optional(),
  location: z.string().optional(),
  employeeCount: z.string().optional(),
});

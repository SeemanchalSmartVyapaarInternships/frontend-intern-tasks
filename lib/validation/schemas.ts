import { z } from "zod";

export const personalDetailsSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be under 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Only letters, spaces, hyphens, and apostrophes allowed"),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be under 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Only letters, spaces, hyphens, and apostrophes allowed"),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((val) => {
      const date = new Date(val);
      const today = new Date();
      const age = today.getFullYear() - date.getFullYear();
      return age >= 16 && age <= 100;
    }, "You must be between 16 and 100 years old"),
  gender: z.enum(["male", "female", "non-binary", "prefer-not-to-say"], {
    errorMap: () => ({ message: "Please select a gender" }),
  }),
});

export const contactInfoSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[+]?[\d\s\-().]{7,15}$/, "Enter a valid phone number"),
  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .max(200, "Address must be under 200 characters"),
  city: z
    .string()
    .min(2, "City must be at least 2 characters")
    .max(100, "City must be under 100 characters"),
  pinCode: z
    .string()
    .min(1, "PIN / ZIP code is required")
    .regex(/^[A-Z0-9\s-]{3,10}$/i, "Enter a valid PIN / ZIP code"),
});

export const skillsExperienceSchema = z.object({
  jobTitle: z
    .string()
    .min(2, "Job title must be at least 2 characters")
    .max(100, "Job title must be under 100 characters"),
  yearsOfExperience: z
    .string()
    .min(1, "Years of experience is required")
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num >= 0 && num <= 50;
    }, "Enter a number between 0 and 50"),
  skills: z
    .array(z.string())
    .min(1, "Add at least one skill")
    .max(15, "Maximum 15 skills allowed"),
  bio: z
    .string()
    .min(30, "Bio must be at least 30 characters")
    .max(500, "Bio must be under 500 characters"),
  portfolioUrl: z
    .string()
    .optional()
    .refine(
      (val) => !val || val === "" || /^https?:\/\/.+\..+/.test(val),
      "Enter a valid URL (must start with http:// or https://)"
    ),
});

export const fullFormSchema = personalDetailsSchema
  .merge(contactInfoSchema)
  .merge(skillsExperienceSchema);

export type PersonalDetailsData = z.infer<typeof personalDetailsSchema>;
export type ContactInfoData = z.infer<typeof contactInfoSchema>;
export type SkillsExperienceData = z.infer<typeof skillsExperienceSchema>;
export type FullFormData = z.infer<typeof fullFormSchema>;

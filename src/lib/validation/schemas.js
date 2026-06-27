import { z } from 'zod';

// Step 1: Personal Details Schema
export const personalSchema = z.object({
  fullName: z.string()
    .min(3, 'Full name must be at least 3 characters')
    .max(50, 'Full name cannot exceed 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Full name can only contain letters and spaces'),
  email: z.string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  dob: z.string()
    .min(1, 'Date of birth is required')
    .refine((val) => {
      if (!val) return false;
      const birthDate = new Date(val);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      return age >= 18;
    }, 'You must be at least 18 years old')
    .refine((val) => {
      if (!val) return false;
      const birthDate = new Date(val);
      const minDate = new Date();
      minDate.setFullYear(minDate.getFullYear() - 120);
      return birthDate > minDate;
    }, 'Please enter a valid date of birth'),
  gender: z.enum(['male', 'female', 'other', 'prefer-not-to-say'], {
    errorMap: () => ({ message: 'Please select a gender option' })
  }),
});

// Step 2: Contact Information Schema
export const contactSchema = z.object({
  phone: z.string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(20, 'Phone number cannot exceed 20 digits')
    .regex(/^[+]?[0-9\s()+-]+$/, 'Please enter a valid phone number'),
  address: z.string()
    .min(5, 'Street address must be at least 5 characters')
    .max(100, 'Street address cannot exceed 100 characters'),
  city: z.string()
    .min(2, 'City must be at least 2 characters')
    .max(50, 'City cannot exceed 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'City can only contain letters and spaces'),
  zipCode: z.string()
    .min(5, 'ZIP/Postal code must be at least 5 digits')
    .max(10, 'ZIP/Postal code cannot exceed 10 characters')
    .regex(/^[0-9A-Za-z\s-]+$/, 'Please enter a valid ZIP/Postal code'),
});

// Step 3: Skills & Experience Fields (defined raw for easy merging/refinement)
const skillsFields = {
  primarySkill: z.string()
    .min(1, 'Please select your primary skill')
    .max(50, 'Skill name cannot exceed 50 characters'),
  experienceLevel: z.enum(['beginner', 'intermediate', 'expert'], {
    errorMap: () => ({ message: 'Please select your experience level' })
  }),
  portfolioUrl: z.string()
    .url('Please enter a valid URL (e.g. https://github.com/username)')
    .or(z.literal('')),
  bio: z.string()
    .min(20, 'Bio must be at least 20 characters')
    .max(500, 'Bio cannot exceed 500 characters'),
  otherSkill: z.string().optional(),
  secondarySkills: z.array(z.string())
    .min(1, 'Please select at least one secondary skill'),
};

// Step 3 Schema (with refinement)
export const skillsSchema = z.object(skillsFields).refine((data) => {
  if (data.primarySkill === 'Other') {
    return !!data.otherSkill && data.otherSkill.trim().length >= 3;
  }
  return true;
}, {
  message: 'Please specify your other skill (minimum 3 characters)',
  path: ['otherSkill'],
});

// Step 4: Review & Declaration Schema
export const reviewSchema = z.object({
  declaration: z.boolean()
    .refine((val) => val === true, 'You must accept the declaration to submit your application'),
});

// Combined Global Schema
export const combinedSchema = z.object({
  ...personalSchema.shape,
  ...contactSchema.shape,
  ...skillsFields,
  ...reviewSchema.shape,
}).refine((data) => {
  if (data.primarySkill === 'Other') {
    return !!data.otherSkill && data.otherSkill.trim().length >= 3;
  }
  return true;
}, {
  message: 'Please specify your other skill (minimum 3 characters)',
  path: ['otherSkill'],
});

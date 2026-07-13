export interface Qualification {
  doctorId: string;
  education: string[];
  certifications: string[];
  affiliations: string[];
  awards: string[];
  languages: string[];
}

export const qualifications: Qualification[] = [
  {
    doctorId: "sarah-johnson",
    education: [
      "MBBS - AIIMS New Delhi",
      "MD Cardiology - PGIMER Chandigarh",
      "Fellowship in Interventional Cardiology",
    ],
    certifications: [
      "Board Certified Cardiologist",
      "Advanced Cardiac Life Support (ACLS)",
      "European Society of Cardiology Certification",
    ],
    affiliations: [
      "MedcareX Hospital",
      "Indian Medical Association",
      "Cardiology Society of India",
    ],
    awards: [
      "Best Cardiologist Award 2024",
      "Excellence in Patient Care",
    ],
    languages: [
      "English",
      "Hindi",
      "Bengali",
    ],
  },

  {
    doctorId: "michael-brown",
    education: [
      "MBBS - CMC Vellore",
      "MD Neurology - AIIMS Delhi",
    ],
    certifications: [
      "Board Certified Neurologist",
      "Stroke Management Certification",
    ],
    affiliations: [
      "MedcareX Hospital",
      "Neurological Society of India",
    ],
    awards: [
      "Outstanding Neurologist 2023",
    ],
    languages: [
      "English",
      "Hindi",
    ],
  },

  {
    doctorId: "emily-davis",
    education: [
      "MBBS - JIPMER",
      "MD Pediatrics",
    ],
    certifications: [
      "Pediatric Advanced Life Support",
      "Neonatal Care Certification",
    ],
    affiliations: [
      "MedcareX Children's Wing",
    ],
    awards: [
      "Child Care Excellence Award",
    ],
    languages: [
      "English",
      "Hindi",
    ],
  },

  {
    doctorId: "david-wilson",
    education: [
      "MBBS",
      "MS Orthopedics",
    ],
    certifications: [
      "Joint Replacement Specialist",
      "Sports Injury Certification",
    ],
    affiliations: [
      "Indian Orthopedic Association",
      "MedcareX Hospital",
    ],
    awards: [
      "Orthopedic Excellence Award",
    ],
    languages: [
      "English",
      "Hindi",
    ],
  },

  {
    doctorId: "lisa-martinez",
    education: [
      "MBBS",
      "MD Dermatology",
    ],
    certifications: [
      "Laser Skin Therapy",
      "Cosmetic Dermatology",
    ],
    affiliations: [
      "MedcareX Skin Centre",
    ],
    awards: [
      "Dermatologist of the Year",
    ],
    languages: [
      "English",
      "Hindi",
    ],
  },

  {
    doctorId: "robert-taylor",
    education: [
      "MBBS",
      "MD Internal Medicine",
    ],
    certifications: [
      "Internal Medicine Board Certification",
    ],
    affiliations: [
      "MedcareX Hospital",
    ],
    awards: [
      "Lifetime Medical Service Award",
    ],
    languages: [
      "English",
      "Hindi",
    ],
  },
];
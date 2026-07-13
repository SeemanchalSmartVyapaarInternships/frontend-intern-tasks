export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  patients: string;
  rating: number;
  reviews: number;
  consultation: string;
  hospital: string;
  location: string;
  available: boolean;

  // Add any other fields your doctors have
  image?: string;
  about?: string;
}
export const doctors = [
  {
    id: "sarah-johnson",
    name: "Dr Sarah Johnson",
    specialty: "Senior Cardiologist",
    experience: "15 Years",
    patients: "12,480+",
    rating: 4.9,
    reviews: 248,
    consultation: "₹800",
    hospital: "MedcareX Hospital",
    location: "Kolkata",
    available: true,
  },

  {
    id: "michael-brown",
    name: "Dr Michael Brown",
    specialty: "Neurologist",
    experience: "12 Years",
    patients: "9,870+",
    rating: 4.8,
    reviews: 190,
    consultation: "₹900",
    hospital: "MedcareX Hospital",
    location: "Delhi",
    available: false,
  },

  {
    id: "emily-davis",
    name: "Dr Emily Davis",
    specialty: "Pediatrician",
    experience: "10 Years",
    patients: "7,200+",
    rating: 4.7,
    reviews: 170,
    consultation: "₹750",
    hospital: "MedcareX Children's Wing",
    location: "Mumbai",
    available: true,
  },

  {
    id: "david-wilson",
    name: "Dr David Wilson",
    specialty: "Orthopedic Surgeon",
    experience: "14 Years",
    patients: "8,500+",
    rating: 4.9,
    reviews: 145,
    consultation: "₹850",
    hospital: "MedcareX Hospital",
    location: "Kolkata",
    available: true,
  },

  {
    id: "lisa-martinez",
    name: "Dr Lisa Martinez",
    specialty: "Dermatologist",
    experience: "9 Years",
    patients: "6,900+",
    rating: 4.8,
    reviews: 162,
    consultation: "₹700",
    hospital: "MedcareX Skin Centre",
    location: "Bangalore",
    available: true,
  },

  {
    id: "robert-taylor",
    name: "Dr Robert Taylor",
    specialty: "General Physician",
    experience: "18 Years",
    patients: "15,000+",
    rating: 4.7,
    reviews: 210,
    consultation: "₹650",
    hospital: "MedcareX Hospital",
    location: "Chennai",
    available: true,
  },
];
export interface Review {
  id: number;
  doctorId: string;
  patient: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export const reviews: Review[] = [
  // ==========================
  // Dr Sarah Johnson
  // ==========================
 {
  id: 1,
  doctorId: "sarah-johnson",
  patient: "Emma Wilson",
  avatar: "EW",
  rating: 5,
  date: "2 days ago",
  comment:
    "Dr. Sarah was incredibly professional and took the time to explain my diagnosis in detail. The treatment plan was clear, and the entire consultation was smooth and reassuring.",
},
  {
    id: 2,
    doctorId: "sarah-johnson",
    patient: "James Carter",
    avatar: "JC",
    rating: 5,
    date: "1 week ago",
    comment:
      "Excellent cardiologist. Very professional, patient, and attentive. My treatment plan was explained in detail.",
  },
  {
    id: 3,
    doctorId: "sarah-johnson",
    patient: "Sophia Lee",
    avatar: "SL",
    rating: 4,
    date: "2 weeks ago",
    comment:
      "Friendly staff and a great experience. Waiting time was minimal and the consultation was very helpful.",
  },

  // ==========================
  // Dr Michael Brown
  // ==========================
  {
    id: 4,
    doctorId: "michael-brown",
    patient: "Daniel Moore",
    avatar: "DM",
    rating: 5,
    date: "3 days ago",
    comment:
      "One of the best neurologists I've met. Took time to understand every concern before suggesting treatment.",
  },
  {
    id: 5,
    doctorId: "michael-brown",
    patient: "Olivia Harris",
    avatar: "OH",
    rating: 4,
    date: "6 days ago",
    comment:
      "Very knowledgeable doctor. The diagnosis was accurate and the follow-up process was smooth.",
  },

  // ==========================
  // Dr Emily Davis
  // ==========================
  {
    id: 6,
    doctorId: "emily-davis",
    patient: "Lucas Walker",
    avatar: "LW",
    rating: 5,
    date: "4 days ago",
    comment:
      "Fantastic pediatrician. My child felt comfortable throughout the visit, and the advice was extremely helpful.",
  },
  {
    id: 7,
    doctorId: "emily-davis",
    patient: "Mia Thompson",
    avatar: "MT",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Kind, patient, and very experienced. We always leave feeling reassured after every appointment.",
  },

  // ==========================
  // Dr David Wilson
  // ==========================
  {
    id: 8,
    doctorId: "david-wilson",
    patient: "Noah Clark",
    avatar: "NC",
    rating: 5,
    date: "Yesterday",
    comment:
      "Excellent orthopedic surgeon. Recovery has been much faster than I expected thanks to the treatment plan.",
  },
  {
    id: 9,
    doctorId: "david-wilson",
    patient: "Ava Rodriguez",
    avatar: "AR",
    rating: 4,
    date: "5 days ago",
    comment:
      "Professional, caring, and explained every step of my surgery and rehabilitation clearly.",
  },

  // ==========================
  // Dr Lisa Martinez
  // ==========================
  {
    id: 10,
    doctorId: "lisa-martinez",
    patient: "Ethan Hall",
    avatar: "EH",
    rating: 5,
    date: "3 days ago",
    comment:
      "The skin treatment worked perfectly. Very satisfied with the consultation and follow-up care.",
  },
  {
    id: 11,
    doctorId: "lisa-martinez",
    patient: "Charlotte Young",
    avatar: "CY",
    rating: 5,
    date: "1 week ago",
    comment:
      "Professional dermatologist with excellent attention to detail. Highly recommended.",
  },

  // ==========================
  // Dr Robert Taylor
  // ==========================
  {
    id: 12,
    doctorId: "robert-taylor",
    patient: "Benjamin King",
    avatar: "BK",
    rating: 5,
    date: "Today",
    comment:
      "Very experienced physician. The consultation was thorough and the prescribed treatment worked well.",
  },
  {
    id: 13,
    doctorId: "robert-taylor",
    patient: "Amelia Scott",
    avatar: "AS",
    rating: 4,
    date: "4 days ago",
    comment:
      "Friendly environment and excellent communication. I felt genuinely cared for throughout my visit.",
  },
];
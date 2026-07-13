export interface DoctorScheduleData {
  doctorId: string;
  workingHours: string;
  consultationType: string;
  weeklyOff: string;
  availability: {
    day: string;
    slots: string[];
    available: boolean;
  }[];
}

export const schedules: DoctorScheduleData[] = [
  {
    doctorId: "sarah-johnson",
    workingHours: "09:00 AM - 05:00 PM",
    consultationType: "In Clinic & Video Consultation",
    weeklyOff: "Sunday",
    availability: [
      {
        day: "Monday",
        available: true,
        slots: ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"],
      },
      {
        day: "Tuesday",
        available: true,
        slots: ["10:00 AM", "12:00 PM", "03:00 PM"],
      },
      {
        day: "Wednesday",
        available: true,
        slots: ["09:30 AM", "01:00 PM", "04:30 PM"],
      },
      {
        day: "Thursday",
        available: true,
        slots: ["09:00 AM", "11:30 AM", "03:30 PM"],
      },
      {
        day: "Friday",
        available: true,
        slots: ["10:00 AM", "12:30 PM", "04:00 PM"],
      },
      {
        day: "Saturday",
        available: true,
        slots: ["09:00 AM", "11:00 AM"],
      },
      {
        day: "Sunday",
        available: false,
        slots: [],
      },
    ],
  },

  {
    doctorId: "michael-brown",
    workingHours: "10:00 AM - 06:00 PM",
    consultationType: "Hospital Visit",
    weeklyOff: "Saturday",
    availability: [
      {
        day: "Monday",
        available: true,
        slots: ["10:00 AM", "12:00 PM", "03:00 PM"],
      },
      {
        day: "Tuesday",
        available: true,
        slots: ["11:00 AM", "01:00 PM", "04:00 PM"],
      },
      {
        day: "Wednesday",
        available: true,
        slots: ["10:30 AM", "02:00 PM"],
      },
      {
        day: "Thursday",
        available: true,
        slots: ["11:30 AM", "03:30 PM"],
      },
      {
        day: "Friday",
        available: true,
        slots: ["10:00 AM", "12:00 PM"],
      },
      {
        day: "Saturday",
        available: false,
        slots: [],
      },
      {
        day: "Sunday",
        available: true,
        slots: ["11:00 AM", "01:00 PM"],
      },
    ],
  },

  {
    doctorId: "emily-davis",
    workingHours: "08:00 AM - 04:00 PM",
    consultationType: "Clinic & Online",
    weeklyOff: "Sunday",
    availability: [
      {
        day: "Monday",
        available: true,
        slots: ["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM"],
      },
      {
        day: "Tuesday",
        available: true,
        slots: ["09:00 AM", "11:00 AM", "01:00 PM", "03:00 PM"],
      },
      {
        day: "Wednesday",
        available: true,
        slots: ["08:30 AM", "10:30 AM", "02:30 PM"],
      },
      {
        day: "Thursday",
        available: true,
        slots: ["09:00 AM", "11:00 AM", "01:00 PM"],
      },
      {
        day: "Friday",
        available: true,
        slots: ["08:00 AM", "10:00 AM", "12:00 PM", "03:00 PM"],
      },
      {
        day: "Saturday",
        available: true,
        slots: ["09:00 AM", "11:00 AM"],
      },
      {
        day: "Sunday",
        available: false,
        slots: [],
      },
    ],
  },

  {
    doctorId: "david-wilson",
    workingHours: "09:00 AM - 05:00 PM",
    consultationType: "Orthopedic OPD",
    weeklyOff: "Sunday",
    availability: [
      {
        day: "Monday",
        available: true,
        slots: ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"],
      },
      {
        day: "Tuesday",
        available: true,
        slots: ["10:00 AM", "12:00 PM", "03:00 PM"],
      },
      {
        day: "Wednesday",
        available: true,
        slots: ["09:30 AM", "11:30 AM", "02:30 PM"],
      },
      {
        day: "Thursday",
        available: true,
        slots: ["09:00 AM", "01:00 PM", "04:00 PM"],
      },
      {
        day: "Friday",
        available: true,
        slots: ["10:00 AM", "12:00 PM", "03:30 PM"],
      },
      {
        day: "Saturday",
        available: true,
        slots: ["09:00 AM", "11:00 AM", "01:00 PM"],
      },
      {
        day: "Sunday",
        available: false,
        slots: [],
      },
    ],
  },

  {
    doctorId: "lisa-martinez",
    workingHours: "11:00 AM - 07:00 PM",
    consultationType: "Clinic Consultation",
    weeklyOff: "Monday",
    availability: [
      {
        day: "Monday",
        available: false,
        slots: [],
      },
      {
        day: "Tuesday",
        available: true,
        slots: ["11:00 AM", "01:00 PM", "04:00 PM", "06:00 PM"],
      },
      {
        day: "Wednesday",
        available: true,
        slots: ["12:00 PM", "02:00 PM", "05:00 PM"],
      },
      {
        day: "Thursday",
        available: true,
        slots: ["11:00 AM", "01:30 PM", "04:30 PM"],
      },
      {
        day: "Friday",
        available: true,
        slots: ["11:30 AM", "02:00 PM", "05:30 PM", "07:00 PM"],
      },
      {
        day: "Saturday",
        available: true,
        slots: ["11:00 AM", "01:00 PM", "03:00 PM"],
      },
      {
        day: "Sunday",
        available: true,
        slots: ["12:00 PM", "02:00 PM"],
      },
    ],
  },

  {
    doctorId: "robert-taylor",
    workingHours: "09:30 AM - 06:30 PM",
    consultationType: "General Consultation",
    weeklyOff: "Sunday",
    availability: [
      {
        day: "Monday",
        available: true,
        slots: ["09:30 AM", "11:30 AM", "02:00 PM", "04:30 PM"],
      },
      {
        day: "Tuesday",
        available: true,
        slots: ["10:00 AM", "12:00 PM", "03:00 PM", "05:30 PM"],
      },
      {
        day: "Wednesday",
        available: true,
        slots: ["09:30 AM", "11:00 AM", "02:30 PM"],
      },
      {
        day: "Thursday",
        available: true,
        slots: ["10:30 AM", "12:30 PM", "04:00 PM", "06:00 PM"],
      },
      {
        day: "Friday",
        available: true,
        slots: ["09:30 AM", "11:30 AM", "03:00 PM", "05:00 PM"],
      },
      {
        day: "Saturday",
        available: true,
        slots: ["10:00 AM", "12:00 PM", "02:00 PM"],
      },
      {
        day: "Sunday",
        available: false,
        slots: [],
      },
    ],
  },
];
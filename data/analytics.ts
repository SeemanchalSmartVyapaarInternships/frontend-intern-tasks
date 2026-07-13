// ============================================================
// Healthcare Analytics — Data
// ============================================================

export interface KpiStat {
  id: string;
  label: string;
  value: string;
  change: string;
  changeType: "up" | "down" | "neutral";
  icon: string;
  color: "blue" | "emerald" | "violet" | "amber";
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  target: number;
}

export interface AppointmentDataPoint {
  day: string;
  count: number;
  completed: number;
  cancelled: number;
}

export interface DepartmentStat {
  id: string;
  name: string;
  patients: number;
  revenue: string;
  satisfaction: number;
  color: string;
  bgColor: string;
}

export interface ActivityItem {
  id: number;
  type: "appointment" | "payment" | "patient" | "report" | "doctor" | "alert";
  title: string;
  description: string;
  time: string;
  status: "success" | "info" | "warning" | "error";
}

// ─── KPI Stats ───────────────────────────────────────────────
export const kpiStats: KpiStat[] = [
  {
    id: "patients",
    label: "Total Patients",
    value: "12,480",
    change: "+12.4%",
    changeType: "up",
    icon: "Users",
    color: "blue",
  },
  {
    id: "revenue",
    label: "Monthly Revenue",
    value: "₹8,42,000",
    change: "+18.2%",
    changeType: "up",
    icon: "IndianRupee",
    color: "emerald",
  },
  {
    id: "appointments",
    label: "Appointments",
    value: "3,294",
    change: "+6.7%",
    changeType: "up",
    icon: "CalendarCheck",
    color: "violet",
  },
  {
    id: "satisfaction",
    label: "Satisfaction Rate",
    value: "97.3%",
    change: "+1.2%",
    changeType: "up",
    icon: "Star",
    color: "amber",
  },
];

// ─── Revenue Trend (last 7 months) ───────────────────────────
export const revenueData: RevenueDataPoint[] = [
  { month: "Jan", revenue: 620000, target: 700000 },
  { month: "Feb", revenue: 710000, target: 720000 },
  { month: "Mar", revenue: 680000, target: 710000 },
  { month: "Apr", revenue: 760000, target: 750000 },
  { month: "May", revenue: 790000, target: 770000 },
  { month: "Jun", revenue: 815000, target: 800000 },
  { month: "Jul", revenue: 842000, target: 820000 },
];

// ─── Weekly Appointments ──────────────────────────────────────
export const appointmentData: AppointmentDataPoint[] = [
  { day: "Mon", count: 48, completed: 42, cancelled: 6 },
  { day: "Tue", count: 62, completed: 58, cancelled: 4 },
  { day: "Wed", count: 54, completed: 50, cancelled: 4 },
  { day: "Thu", count: 70, completed: 65, cancelled: 5 },
  { day: "Fri", count: 58, completed: 53, cancelled: 5 },
  { day: "Sat", count: 36, completed: 34, cancelled: 2 },
  { day: "Sun", count: 18, completed: 16, cancelled: 2 },
];

// ─── Department Stats ─────────────────────────────────────────
export const departmentStats: DepartmentStat[] = [
  {
    id: "cardiology",
    name: "Cardiology",
    patients: 3840,
    revenue: "₹2,40,000",
    satisfaction: 96,
    color: "text-rose-600",
    bgColor: "bg-rose-500",
  },
  {
    id: "neurology",
    name: "Neurology",
    patients: 2910,
    revenue: "₹1,98,000",
    satisfaction: 94,
    color: "text-violet-600",
    bgColor: "bg-violet-500",
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    patients: 2470,
    revenue: "₹1,62,000",
    satisfaction: 91,
    color: "text-blue-600",
    bgColor: "bg-blue-500",
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    patients: 1920,
    revenue: "₹1,08,000",
    satisfaction: 98,
    color: "text-emerald-600",
    bgColor: "bg-emerald-500",
  },
  {
    id: "dermatology",
    name: "Dermatology",
    patients: 1560,
    revenue: "₹84,000",
    satisfaction: 93,
    color: "text-amber-600",
    bgColor: "bg-amber-500",
  },
  {
    id: "general",
    name: "General Medicine",
    patients: 1340,
    revenue: "₹62,000",
    satisfaction: 89,
    color: "text-cyan-600",
    bgColor: "bg-cyan-500",
  },
];

// ─── Recent Activity ──────────────────────────────────────────
export const recentActivity: ActivityItem[] = [
  {
    id: 1,
    type: "appointment",
    title: "New Appointment Booked",
    description: "Rahul Sharma booked an appointment with Dr Sarah Johnson",
    time: "2 min ago",
    status: "success",
  },
  {
    id: 2,
    type: "payment",
    title: "Payment Received",
    description: "₹800 payment confirmed for consultation #APT-4821",
    time: "14 min ago",
    status: "success",
  },
  {
    id: 3,
    type: "patient",
    title: "New Patient Registered",
    description: "Priya Mehta registered as a new patient at MedcareX",
    time: "38 min ago",
    status: "info",
  },
  {
    id: 4,
    type: "report",
    title: "Lab Report Uploaded",
    description: "Blood work results uploaded for patient ID #PT-3302",
    time: "1 hr ago",
    status: "info",
  },
  {
    id: 5,
    type: "appointment",
    title: "Appointment Cancelled",
    description: "Appointment #APT-4819 cancelled by Dr Michael Brown",
    time: "2 hr ago",
    status: "warning",
  },
  {
    id: 6,
    type: "doctor",
    title: "Doctor Schedule Updated",
    description: "Dr Lisa Martinez updated consultation hours for August",
    time: "3 hr ago",
    status: "info",
  },
  {
    id: 7,
    type: "alert",
    title: "Low Stock Alert",
    description: "ICU ward supplies running below threshold — reorder required",
    time: "4 hr ago",
    status: "error",
  },
  {
    id: 8,
    type: "payment",
    title: "Payment Received",
    description: "₹1,200 payment confirmed for consultation #APT-4815",
    time: "5 hr ago",
    status: "success",
  },
];

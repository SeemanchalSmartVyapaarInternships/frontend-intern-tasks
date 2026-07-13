"use client";

import {
  Star,
  Users,
  CalendarDays,
  Award,
} from "lucide-react";

import Card from "@/components/ui/Card";
import FadeIn from "@/components/ui/Fadein";

interface Doctor {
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
}

interface DoctorStatsProps {
  doctor: Doctor;
}

export default function DoctorStats({
  doctor,
}: DoctorStatsProps) {
  const stats = [
    {
      title: "Rating",
      value: doctor.rating.toString(),
      icon: Star,
      color: "text-yellow-500",
      bg: "bg-yellow-100",
    },
    {
      title: "Patients",
      value: doctor.patients,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Reviews",
      value: doctor.reviews.toString(),
      icon: CalendarDays,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      title: "Experience",
      value: doctor.experience,
      icon: Award,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
  ];

  return (
    <FadeIn delay={0.3}>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <FadeIn
              key={item.title}
              delay={0.35 + index * 0.08}
            >
              <Card hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {item.title}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-slate-900">
                      {item.value}
                    </h3>
                  </div>

                  <div
                    className={`rounded-2xl ${item.bg} p-4`}
                  >
                    <Icon
                      size={28}
                      className={item.color}
                    />
                  </div>
                </div>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </FadeIn>
  );
}
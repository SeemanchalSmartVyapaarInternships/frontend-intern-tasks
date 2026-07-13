"use client";

import Link from "next/link";

import {
  Star,
  BriefcaseMedical,
  UserCircle2,
  CalendarCheck,
  Award,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  available: boolean;
}

export default function DoctorCard({
  id,
  name,
  specialty,
  experience,
  rating,
  available,
}: DoctorCardProps) {
  return (
    <Card
      hover
      className="group overflow-hidden border border-white/70 bg-white/90 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)]"
    >
      <div className="flex flex-col items-center text-center">
        {/* Avatar */}
        <div className="relative mb-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-xl shadow-blue-500/30 transition-transform duration-300 group-hover:scale-105">
            <UserCircle2 size={52} />
          </div>

          {available && (
            <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-white bg-emerald-500" />
          )}
        </div>

        {/* Name */}
        <h3 className="text-2xl font-bold text-slate-900">
          {name}
        </h3>

        {/* Specialty */}
        <div className="mt-3 flex items-center gap-2 text-slate-500">
          <BriefcaseMedical
            size={17}
            className="text-blue-600"
          />

          <span className="text-sm font-medium">
            {specialty}
          </span>
        </div>

        {/* Rating */}
        <div className="mt-5 flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2">
          <Star
            size={18}
            className="fill-amber-400 text-amber-400"
          />

          <span className="font-semibold text-slate-800">
            {rating}
          </span>
        </div>

        {/* Experience */}
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3">
          <Award
            size={18}
            className="text-blue-600"
          />

          <span className="text-sm font-medium text-slate-600">
            {experience} Experience
          </span>
        </div>

        {/* Availability */}
        <div className="mt-6">
          <Badge
            color={available ? "green" : "red"}
            dot
          >
            {available
              ? "Available Today"
              : "Unavailable"}
          </Badge>
        </div>

        {/* View Profile */}
        <Link
          href={`/doctor/${id}`}
          className="mt-4 w-full"
        >
          <Button
            fullWidth
            disabled={!available}
            className={
              available
                ? "bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
                : ""
            }
            variant={
              available ? "primary" : "outline"
            }
          >
            <CalendarCheck
              size={18}
              className="mr-2"
            />

            View Profile
          </Button>
        </Link>
      </div>
    </Card>
  );
}
"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Building2,
  Trophy,
  Languages,
} from "lucide-react";

import { qualifications } from "@/data/qualifications";
import { Doctor } from "@/data/doctors";

interface QualificationsProps {
  doctor: Doctor;
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Qualifications({
  doctor,
}: QualificationsProps) {
  const qualification = qualifications.find(
    (item) => item.doctorId === doctor.id
  );

  if (!qualification) return null;

  return (
    <motion.section
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Qualifications & Expertise
        </h2>

        <p className="mt-2 text-slate-500">
          Professional background, education and achievements.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Education */}
        <div className="rounded-2xl bg-slate-50 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-100 p-3">
              <GraduationCap
                size={22}
                className="text-emerald-600"
              />
            </div>

            <h3 className="text-lg font-semibold">
              Education
            </h3>
          </div>

          <ul className="space-y-3">
            {qualification.education.map((item) => (
              <li
                key={item}
                className="text-sm leading-6 text-slate-600"
              >
                • {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications */}
        <div className="rounded-2xl bg-slate-50 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
              <Award
                size={22}
                className="text-blue-600"
              />
            </div>

            <h3 className="text-lg font-semibold">
              Certifications
            </h3>
          </div>

          <ul className="space-y-3">
            {qualification.certifications.map((item) => (
              <li
                key={item}
                className="text-sm leading-6 text-slate-600"
              >
                • {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Affiliations */}
        <div className="rounded-2xl bg-slate-50 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-3">
              <Building2
                size={22}
                className="text-purple-600"
              />
            </div>

            <h3 className="text-lg font-semibold">
              Affiliations
            </h3>
          </div>

          <ul className="space-y-3">
            {qualification.affiliations.map((item) => (
              <li
                key={item}
                className="text-sm leading-6 text-slate-600"
              >
                • {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Awards */}
        <div className="rounded-2xl bg-slate-50 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-amber-100 p-3">
              <Trophy
                size={22}
                className="text-amber-600"
              />
            </div>

            <h3 className="text-lg font-semibold">
              Awards
            </h3>
          </div>

          <ul className="space-y-3">
            {qualification.awards.map((item) => (
              <li
                key={item}
                className="text-sm leading-6 text-slate-600"
              >
                • {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Languages */}
      <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-50 to-cyan-50 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-white p-3 shadow-sm">
            <Languages
              size={22}
              className="text-emerald-600"
            />
          </div>

          <h3 className="text-lg font-semibold">
            Languages Spoken
          </h3>
        </div>

        <div className="flex flex-wrap gap-3">
          {qualification.languages.map((language) => (
            <span
              key={language}
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
            >
              {language}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
"use client";

import Card from "@/components/ui/Card";
import FadeIn from "@/components/ui/Fadein";

import {
  FileText,
  Download,
  CheckCircle2,
} from "lucide-react";

import { reports } from "@/data/dashboard";

export default function ReportsPreview() {
  return (
    <FadeIn delay={0.5}>
      <Card hover>
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText
              className="text-blue-600"
              size={20}
            />

            <h2 className="text-xl font-semibold">
              Medical Reports
            </h2>
          </div>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {reports.length} Reports
          </span>
        </div>

        <div className="space-y-4">
          {reports.map((report, index) => (
            <FadeIn
              key={report.id}
              delay={0.6 + index * 0.1}
            >
              <div className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-white hover:shadow-md">
                {/* Left */}
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                    <FileText
                      size={22}
                      className="text-blue-600"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {report.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Last Updated • {report.date}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    <Download size={13} />
                    PDF
                  </span>

                  <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 size={14} />
                    Ready
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Card>
    </FadeIn>
  );
}
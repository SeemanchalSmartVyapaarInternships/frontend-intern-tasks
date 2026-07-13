"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Review } from "@/data/reviews";

interface PatientReviewsProps {
  reviews: Review[];
}

export default function PatientReviews({
  reviews,
}: PatientReviewsProps) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Patient Reviews
        </h2>
        <p className="mt-1 text-slate-500">
          Experiences shared by patients after their consultations.
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-slate-500">
            No reviews available for this doctor yet.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: index * 0.08,
              }}
              className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-lg font-semibold text-white">
                  {review.avatar}
                </div>

                <div className="flex-1">
                  {/* Header */}
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {review.patient}
                      </h3>

                      <p className="text-sm text-slate-500">
                        {review.date}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className={
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-slate-300"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  {/* Review */}
                  <p className="mt-4 leading-7 text-slate-600">
                    {review.comment}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
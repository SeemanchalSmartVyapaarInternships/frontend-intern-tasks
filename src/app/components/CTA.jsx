"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="
          relative
          overflow-hidden
          max-w-6xl
          mx-auto
          rounded-3xl
          bg-gradient-to-r
          from-blue-600
          via-indigo-600
          to-purple-600
          p-12
          md:p-20
          text-center
          shadow-2xl
        "
      >
        {/* Background Glow Effects */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-pink-400/20 rounded-full blur-3xl"></div>

        {/* Content */}
        <div className="relative z-10">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white"
          >
            Ready to Grow Faster?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto"
          >
            Join over 10,000+ businesses using NovaAI to automate
            workflows, increase productivity, and scale revenue.
          </motion.p>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap justify-center gap-8 text-white">
            <div>
              <h3 className="text-3xl font-bold">10K+</h3>
              <p className="text-blue-100">Active Users</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">99.9%</h3>
              <p className="text-blue-100">Uptime</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">$2M+</h3>
              <p className="text-blue-100">Revenue Generated</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="
                bg-white
                text-black
                px-8
                py-4
                rounded-xl
                font-semibold
                shadow-lg
              "
            >
              Start Free Trial
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="
                border
                border-white
                text-white
                px-8
                py-4
                rounded-xl
                font-semibold
                backdrop-blur-md
              "
            >
              Book a Demo
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
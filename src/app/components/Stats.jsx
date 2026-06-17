"use client";

import { motion } from "framer-motion";

export default function Stats() {
const stats = [
{ number: "10K+", label: "Active Users", icon: "👥" },
{ number: "99.9%", label: "Uptime", icon: "⚡" },
{ number: "$2M+", label: "Revenue Generated", icon: "💰" }
];

return ( <section id="stats" className="max-w-6xl mx-auto py-24 px-6">


  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-5xl font-bold text-center mb-4"
  >
    Trusted Worldwide
  </motion.h2>

  <p className="text-center text-gray-400 mb-14 max-w-2xl mx-auto">
    Join thousands of businesses using NovaAI to automate,
    scale, and grow faster.
  </p>

  <div className="grid md:grid-cols-3 gap-8">
    {stats.map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 }}
        whileHover={{
          y: -10,
          scale: 1.03
        }}
        className="
          bg-slate-900
          border
          border-slate-700
          hover:border-blue-500
          hover:shadow-[0_0_35px_rgba(59,130,246,0.25)]
          transition-all
          duration-300
          p-8
          rounded-3xl
          text-center
        "
      >
        <div className="text-5xl mb-4">
          {item.icon}
        </div>

        <h3 className="text-5xl font-bold text-blue-500">
          {item.number}
        </h3>

        <p className="mt-3 text-gray-400 text-lg">
          {item.label}
        </p>
      </motion.div>
    ))}
  </div>
</section>


);
}

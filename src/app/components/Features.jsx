"use client";

import { motion } from "framer-motion";

const features = [
{
icon: "⚡",
title: "AI Automation",
desc: "Automate repetitive tasks and streamline workflows with intelligent AI-powered processes."
},
{
icon: "📊",
title: "Advanced Analytics",
desc: "Gain real-time insights into business performance with powerful reporting dashboards."
},
{
icon: "🔒",
title: "Enterprise Security",
desc: "Protect your data with enterprise-grade security, encryption, and compliance standards."
}
];

export default function Features() {
return ( <section className="max-w-7xl mx-auto py-28 px-6">

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-5xl font-bold text-center mb-4"
  >
    Powerful Features
  </motion.h2>

  <motion.p
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: 0.2 }}
    className="text-center text-gray-400 max-w-2xl mx-auto mb-16"
  >
    Everything you need to scale your business faster,
    improve productivity, and drive growth.
  </motion.p>

  <div className="grid md:grid-cols-3 gap-8">
    {features.map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 }}
        whileHover={{
          y: -12,
          scale: 1.03
        }}
        className="
          relative
          overflow-hidden
          bg-slate-900
          p-8
          rounded-3xl
          border
          border-slate-700
          hover:border-blue-500
          hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]
          transition-all
          duration-300
        "
      >
        <div className="
          w-16
          h-16
          flex
          items-center
          justify-center
          text-3xl
          rounded-2xl
          bg-gradient-to-br
          from-blue-500
          to-purple-600
          mb-6
        ">
          {item.icon}
        </div>

        <h3 className="text-2xl font-semibold mb-4">
          {item.title}
        </h3>

        <p className="text-gray-400 leading-relaxed">
          {item.desc}
        </p>

        <div className="
          absolute
          -right-10
          -bottom-10
          w-32
          h-32
          bg-blue-500/10
          rounded-full
          blur-2xl
        "></div>
      </motion.div>
    ))}
  </div>
</section>

);
}

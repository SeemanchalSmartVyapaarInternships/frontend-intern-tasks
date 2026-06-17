"use client";

import { motion, useScroll } from "framer-motion";

export default function Navbar() {
const { scrollYProgress } = useScroll();

return (
<>
{/* Scroll Progress Bar */}
<motion.div
className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 origin-left z-50"
style={{ scaleX: scrollYProgress }}
/>


  <motion.nav
    initial={{ y: -50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    className="
      sticky
      top-0
      z-40
      backdrop-blur-xl
      bg-black/30
      border-b
      border-white/10
    "
  >
    <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

      {/* Logo */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        NovaAI
      </h1>

      {/* Navigation */}
      <div className="hidden md:flex gap-8 text-gray-300">
        <a
          href="#features"
          className="hover:text-white transition duration-300"
        >
          Features
        </a>

        <a
          href="#stats"
          className="hover:text-white transition duration-300"
        >
          Statistics
        </a>

        <a
          href="#pricing"
          className="hover:text-white transition duration-300"
        >
          Pricing
        </a>

        <a
          href="#contact"
          className="hover:text-white transition duration-300"
        >
          Contact
        </a>
      </div>

      {/* CTA */}
      <button
        className="
          bg-gradient-to-r
          from-blue-600
          to-purple-600
          px-6
          py-3
          rounded-xl
          font-medium
          hover:scale-105
          transition
          shadow-lg
        "
      >
        Get Started
      </button>

    </div>
  </motion.nav>
</>


);
}

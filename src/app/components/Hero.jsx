"use client";

import { motion } from "framer-motion";

export default function Hero() {
return ( <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

  <motion.h1
    initial={{ opacity: 0, y: 80 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="text-5xl md:text-7xl font-bold"
  >
    Future of SaaS{" "}
    <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
      Starts Here
    </span>
  </motion.h1>

  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.4 }}
    className="mt-6 text-gray-400 max-w-2xl text-lg"
  >
    Build faster, collaborate smarter and scale your business with
    powerful AI-driven solutions.
  </motion.p>

  {/* CTA Buttons */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.8 }}
    className="mt-10 flex flex-col sm:flex-row gap-4"
  >
    <button className="bg-blue-600 px-8 py-4 rounded-xl hover:scale-105 transition">
      Start Free
    </button>

    <button className="border border-gray-600 px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">
      Watch Demo
    </button>
  </motion.div>

  {/* Dashboard Preview */}
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1 }}
    className="mt-16 w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl"
  >
    <div className="grid md:grid-cols-3 gap-4">

      <div className="bg-blue-500/20 rounded-2xl p-6">
        <p className="text-sm text-gray-400">Revenue</p>
        <h3 className="text-3xl font-bold mt-2">$245K</h3>
        <p className="text-green-400 mt-2">+24%</p>
      </div>

      <div className="bg-purple-500/20 rounded-2xl p-6">
        <p className="text-sm text-gray-400">Users</p>
        <h3 className="text-3xl font-bold mt-2">10,482</h3>
        <p className="text-green-400 mt-2">+18%</p>
      </div>

      <div className="bg-indigo-500/20 rounded-2xl p-6">
        <p className="text-sm text-gray-400">Projects</p>
        <h3 className="text-3xl font-bold mt-2">1,240</h3>
        <p className="text-green-400 mt-2">+12%</p>
      </div>

    </div>

    <div className="mt-8 flex items-end gap-3 h-32">
      <div className="w-10 h-16 bg-blue-400 rounded-t-lg"></div>
      <div className="w-10 h-24 bg-blue-500 rounded-t-lg"></div>
      <div className="w-10 h-20 bg-indigo-500 rounded-t-lg"></div>
      <div className="w-10 h-28 bg-purple-500 rounded-t-lg"></div>
      <div className="w-10 h-24 bg-blue-600 rounded-t-lg"></div>
      <div className="w-10 h-32 bg-purple-600 rounded-t-lg"></div>
    </div>
  </motion.div>

</section>


);
}

import React from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full z-50"
    >
      <div className="backdrop-blur bg-white/60 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-sand-300 to-amber-400 flex items-center justify-center shadow">
              <span className="text-sm font-semibold text-white">AV</span>
            </div>
            <div className="text-lg font-serif font-semibold">AeroVista</div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-gray-700">
            <a href="#destinations" className="hover:text-gray-900">Destinations</a>
            <a href="#experiences" className="hover:text-gray-900">Experiences</a>
            <a href="#membership" className="hover:text-gray-900">Membership</a>
            <a href="#contact" className="hover:text-gray-900">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden md:inline px-4 py-2 rounded-md border border-gray-200 text-sm hover:shadow">
              Sign in
            </button>
            <button className="px-4 py-2 rounded-full bg-navy-900 text-black text-sm shadow hover:bg-navy-800">
              Book a Trip
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

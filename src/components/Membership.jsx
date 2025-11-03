import React from "react";
import { motion } from "framer-motion";

export default function Membership() {
  return (
    <section id="membership" className="py-16 bg-linear-to-r from-amber-50 to-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-semibold text-gray-900 mb-3"
        >
          Join the Elite Explorer Club
        </motion.h3>
        <p className="text-gray-600 mb-6">
          Priority booking, exclusive member-only itineraries, and a dedicated travel concierge.
          Limited membership for a bespoke experience.
        </p>

        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.08 }}
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <input
            type="email"
            placeholder="Email address"
            className="px-4 py-3 rounded-full border border-gray-200 w-full sm:w-auto sm:flex-1"
          />
          <button className="px-6 py-3 rounded-full bg-navy-900 text-white font-semibold">
            Join Now
          </button>
        </motion.form>
      </div>
    </section>
  );
}

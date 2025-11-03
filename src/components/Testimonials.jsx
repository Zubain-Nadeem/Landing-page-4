import React from "react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Eleanor P.",
    text: "AeroVista planned the most effortless honeymoon — every detail felt bespoke.",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Marcus J.",
    text: "Private jet booking was flawless. The team anticipated every need.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Lina K.",
    text: "From villas to guides, everything was impeccable. Highly recommend.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">Traveler Stories</h2>

        <div className="grid gap-6 sm:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow"
            >
              <div className="flex items-start gap-4">
                <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="text-left">
                  <p className="text-gray-700 italic">“{r.text}”</p>
                  <div className="mt-3 text-sm font-semibold text-gray-900">{r.name}</div>
                </div>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

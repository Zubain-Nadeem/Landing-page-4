import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    id: 1,
    title: "Private Jet Transfer",
    desc: "Seamless, on-demand transfers between major hubs and private runways.",
    img: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Curated Culinary Tours",
    desc: "Michelin chefs and private tastings arranged across regions.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY8xcw1YYJ2ALDisPeBKUo4UaTh6KcIm37bQ&s",
  },
  {
    id: 3,
    title: "Wellness & Spa Retreats",
    desc: "Bespoke wellness programs with world-class therapists.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb8y_9vOcT9mqxKSkI9T0vUDwGXDWJjRgAtg&s",
  },
];

export default function Experiences() {
  return (
    <section id="experiences" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Luxury Experiences</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {experiences.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              className="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden"
            >
              <div className="h-44 overflow-hidden">
                <img src={e.img} alt={e.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-gray-900">{e.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{e.desc}</p>
                <div className="mt-4">
                  <button className="px-4 py-2 rounded-full bg-navy-900 text-white text-sm shadow">Learn more</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

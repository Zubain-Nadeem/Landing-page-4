import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-sm font-semibold">
            Curated Journeys
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold leading-tight text-gray-900">
            Experience Travel, <span className="text-navy-800">Redefined</span>
          </h1>

          <p className="text-gray-600 max-w-xl">
            AeroVista crafts exclusive travel for discerning guests — private villas, curated activities,
            and seamless concierge service. Luxury without compromise.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <button className="rounded-full px-6 py-3 bg-navy-900 text-white font-semibold shadow hover:scale-[1.02] transition">
              Explore Destinations
            </button>
            <button className="rounded-full px-6 py-3 border border-gray-200 text-gray-800 hover:bg-gray-50 transition">
              Request a Quote
            </button>
          </div>

          <div className="flex gap-4 text-sm text-gray-500 mt-4">
            <div>Private jets · Tailored itineraries</div>
            <div>•</div>
            <div>White-glove service</div>
            <div>•</div>
            <div>Member experiences</div>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80"
            alt="luxury beach villa"
            className="w-full h-80 sm:h-[500px] object-cover"
          />

          {/* floating badge */}
          <div className="absolute left-6 bottom-6 bg-white/90 rounded-xl p-3 border border-gray-100 shadow">
            <div className="text-sm text-gray-700 font-semibold">Private Villa · Maldives</div>
            <div className="text-xs text-gray-500">From $2,800 / night</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

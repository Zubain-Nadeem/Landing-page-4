import React from "react";
import { motion } from "framer-motion";

const destinations = [
  {
    id: 1,
    title: "Maldives Retreat",
    place: "Private villa & island",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Tuscany Villas",
    place: "Countryside estates",
    img: "https://www.redsavannah.com/-/media/countries/italy/tuscany/podere-cipressi/podere-cipressi-tuscany-main-villa.jpg?h=700&w=1400&udi=1&cropregion=0,238,1800,1138&hash=F05A73B0B05337F3907390D057E78421",
  },
  {
    id: 3,
    title: "Swiss Alpine Escape",
    place: "Luxury mountain chalet",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Kyoto Private Tour",
    place: "Cultural & culinary",
    img: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/09/5b/2e/e2.jpg",
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-gray-900">Featured Destinations</h2>
          <a href="#" className="text-sm text-navy-800 underline">View all</a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d, i) => (
            <motion.article
              key={d.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              className="relative rounded-2xl overflow-hidden shadow-lg group"
            >
              <img src={d.img} alt={d.title} className="w-full h-56 object-cover group-hover:scale-105 transition" />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent flex items-end p-4">
                <div>
                  <div className="text-white font-semibold">{d.title}</div>
                  <div className="text-xs text-gray-200">{d.place}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

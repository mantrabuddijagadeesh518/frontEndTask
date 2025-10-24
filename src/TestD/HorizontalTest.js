import React from "react";
import { motion } from "framer-motion";
import Details from "./Details";

export default function HorizontalTest({ data, selected, setSelected }) {
  return (
    <div className="w-full overflow-x-auto py-8">
      <div className="flex flex-nowrap gap-6 min-w-max px-6">
        {data.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-shrink-0 w-72 h-96 bg-gray-900 rounded-3xl shadow-2xl cursor-pointer relative overflow-hidden"
            onClick={() => setSelected(item)}
          >
            <img
              src={item.image_url}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent text-white flex flex-col">
              <span className="inline-block bg-black/60 text-xs px-2 py-1 rounded-full font-medium">
                {item.category || "Photography"}
              </span>
              <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
              <p className="mt-1 text-sm line-clamp-3">
                {item.short_description ||
                  "In a post-apocalyptic world, a lone survivor battles both mutants and human predators."}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* DETAILS MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-700 text-xl font-bold"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
            <Details product={selected} />
          </div>
        </div>
      )}
    </div>
  );
}

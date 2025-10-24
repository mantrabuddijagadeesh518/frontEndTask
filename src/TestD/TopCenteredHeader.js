import React from "react";
import { motion } from "framer-motion";

export default function TopCenteredHeader() {
  return (
    <motion.div
      className="fixed top-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-center bg-gray-50 p-4 rounded-lg shadow-lg z-50"
      animate={{ y: [0, -5, 0] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
    >
      <img src="/Logo.png" alt="Alkye Logo" className="w-16 h-16 mb-2" />
      <h1 className="text-3xl font-bold text-gray-900">Alkye</h1>
      <p className="text-gray-500 text-sm">The easiest test you will ever do</p>
    </motion.div>
  );
}

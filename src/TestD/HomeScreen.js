import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Details from "./Details";

export default function HomeScreen() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://alkye-test-422384984803.us-central1.run.app/myapp/list/")
      .then((res) => res.json())
      .then(setData)
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="relative w-full h-screen bg-gray-50">
  {/* HEADER */}
  <header className="flex flex-col items-center justify-center h-screen text-center bg-gray-50">
    <motion.div
      className="flex flex-col items-center justify-center"
      animate={{ y: [0, -5, 0] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
    >
      <img src="/Logo.png" alt="Alkye Logo" className="w-16 h-16 mb-4" />
      <h1 className="text-5xl font-extrabold text-gray-900">Alkye</h1>
      <p className="text-gray-500 text-lg mt-2">
        The easiest test you will ever do
      </p>
    </motion.div>
  </header>

  {/* HORIZONTAL SCROLL CARDS */}
  <div style={{ width: "100%", overflowX: "auto" }}>
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "16px",
        minWidth: "max-content",
        padding: "32px 0",
      }}
    >
      {data.map((item) => (
        <motion.div
          key={item.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            flexShrink: 0,
            width: "280px",
            height: "384px",
            borderRadius: "24px",
            overflow: "hidden",
            cursor: "pointer",
            backgroundColor: "#1f2937", // Tailwind gray-900
            boxShadow:
              "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
            position: "relative",
            display: "flex",
            flexDirection: "column",
          }}
          onClick={() => setSelected(item)}
        >
          <img
            src={item.image_url}
            alt={item.title}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              padding: "16px",
              background:
                "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))",
              color: "white",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span
              style={{
                display: "inline-block",
                backgroundColor: "rgba(0,0,0,0.6)",
                fontSize: "12px",
                padding: "2px 8px",
                borderRadius: "9999px",
                fontWeight: 500,
              }}
            >
              {item.category || "Photography"}
            </span>
            <h2 style={{ marginTop: "8px", fontSize: "18px", fontWeight: 600 }}>
              {item.title}
            </h2>
          </div>
        </motion.div>
      ))}
    </div>
  </div>

  {/* DETAILS MODAL */}
  {selected && (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 50,
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "24px",
          maxWidth: "768px",
          width: "100%",
          padding: "24px",
          position: "relative",
        }}
      >
        <button
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            fontSize: "24px",
            fontWeight: "bold",
            color: "#374151", // gray-700
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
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

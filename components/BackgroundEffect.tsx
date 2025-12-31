"use client";
import { motion } from "framer-motion";

export default function BackgroundEffect() {
  const items = ["🌸", "✨", "❤️", "Stay Happy", "2026", "Beautiful"];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-200/20 whitespace-nowrap font-cursive"
          initial={{ y: "100vh", x: Math.random() * 100 + "vw" }}
          animate={{ y: "-10vh", x: (Math.random() * 100) + "vw" }}
          transition={{ duration: Math.random() * 15 + 10, repeat: Infinity, delay: Math.random() * 10 }}
        >
          {items[i % items.length]}
        </motion.div>
      ))}
    </div>
  );
}
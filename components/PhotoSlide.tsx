"use client";
import { motion } from "framer-motion";

export default function PhotoSlide({ onComplete }: { onComplete: () => void }) {
  const images = ["/images/1.jpg", "/images/2.jpg", "/images/3.jpg"]; // public/images folder mein rakhein

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black p-6 text-center">
      <h2 className="text-pink-200 text-2xl font-cursive mb-12">Some beautiful moments...</h2>
      <div className="relative w-64 h-80">
        {images.map((img, i) => (
          <motion.div
            key={i}
            drag
            className="absolute inset-0 bg-white p-3 shadow-2xl border-b-8 border-gray-100 rotate-[-5deg] even:rotate-[5deg]"
            style={{ zIndex: images.length - i }}
            whileHover={{ scale: 1.05, rotate: 0 }}
          >
            <img src={img} alt="Memory" className="w-full h-60 object-cover rounded-sm grayscale hover:grayscale-0 transition-all" />
            <p className="text-black font-cursive mt-3 text-sm italic">Capture of 2025 ✨</p>
          </motion.div>
        ))}
      </div>
      <button onClick={onComplete} className="mt-16 text-pink-400 border-b border-pink-400 uppercase text-xs tracking-[0.3em]">Continue</button>
    </div>
  );
}
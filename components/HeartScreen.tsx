"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function HeartScreen({ onComplete, onStartInteraction }: { onComplete: () => void, onStartInteraction: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isHolding && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 100 : prev + 1));
      }, 30);
    } else {
      clearInterval(interval);
    }
    if (progress >= 100) onComplete();
    return () => clearInterval(interval);
  }, [isHolding, progress, onComplete]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black transition-all">
      <motion.div
        onMouseDown={() => { setIsHolding(true); onStartInteraction(); }}
        onMouseUp={() => setIsHolding(false)}
        onTouchStart={() => { setIsHolding(true); onStartInteraction(); }}
        onTouchEnd={() => setIsHolding(false)}
        animate={{ scale: isHolding ? 1.2 : 1 }}
        className="relative cursor-pointer"
      >
        <div className="text-9xl relative z-10">❤️</div>
        {/* Progress Fill Effect */}
        <motion.div 
          className="absolute bottom-0 left-0 w-full bg-red-600 rounded-full z-0"
          style={{ height: `${progress}%`, opacity: 0.5 }}
        />
      </motion.div>
      <p className="mt-8 text-pink-200 tracking-widest animate-pulse uppercase text-xs">
        {isHolding ? "Keep holding..." : "Hold to Start"}
      </p>
    </div>
  );
}
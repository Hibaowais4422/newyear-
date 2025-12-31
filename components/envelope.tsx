"use client";
import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";

export default function Envelope({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={onComplete}
        className="cursor-pointer group"
      >
        <div className="bg-[#d14d4d] w-72 h-48 rounded-lg relative flex items-center justify-center shadow-2xl border-t-4 border-red-400">
          <div className="absolute top-0 left-0 w-full h-full border-2 border-dashed border-white/20 rounded-lg"></div>
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="bg-yellow-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-2 border-white"
          >
            <MailOpen className="text-black w-6 h-6" />
          </motion.div>
        </div>
        <p className="text-white mt-8 text-center animate-pulse uppercase tracking-widest text-xs">Tap to open the letter</p>
      </motion.div>
    </div>
  );
}
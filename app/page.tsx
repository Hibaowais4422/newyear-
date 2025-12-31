"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeartScreen from "@/components/HeartScreen";
import CardStack from "@/components/CardStack";
import GoldenTicket from "@/components/GoldenTicket";
import FinalLetter from "@/components/FinalLetter";
import BackgroundEffect from "@/components/BackgroundEffect";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  // Step 1: Heart, Step 2: Cards, Step 3: Ticket, Step 4: Final Letter
  const [step, setStep] = useState(1);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Pop sound for ticket claim
  const playPop = () => {
    const audio = new Audio("/audio/pop.mp3");
    audio.volume = 0.5;
    audio.play().catch(() => {});
  };

  return (
    <main className="relative bg-black min-h-screen overflow-hidden">
      <BackgroundEffect />
      <MusicPlayer playTrigger={isMusicPlaying} />

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* STEP 1: Puranay style wala Heart */}
          {step === 1 && (
            <HeartScreen 
              onStartInteraction={() => setIsMusicPlaying(true)} 
              onComplete={() => setStep(2)} 
            />
          )}

          {/* STEP 2: Cards (Distractions) */}
          {step === 2 && (
            <CardStack onComplete={() => setStep(3)} />
          )}

          {/* STEP 3: Golden Ticket */}
          {step === 3 && (
            <GoldenTicket onComplete={() => { 
              playPop(); 
              setStep(4); 
            }} />
          )}

          {/* STEP 4: Final Letter (Directly after ticket) */}
          {step === 4 && (
            <FinalLetter />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
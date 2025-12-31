"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function FinalLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [userReply, setUserReply] = useState("");
  
  // 1. APNA WHATSAPP NUMBER YAHAN LIKHEIN (Example: 923001234567)
  const myPhoneNumber = "923223097977"; 

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ff758c", "#ff7eb3", "#f72585"],
      });
    }
  };

  const sendToWhatsApp = () => {
    if (!userReply.trim()) {
      alert("Pehle kuch likh toh do! 😊");
      return;
    }
    const encodedMessage = encodeURIComponent(`Hi! I just read your New Year surprise. My reply: ${userReply}`);
    const whatsappUrl = `https://wa.me/${myPhoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-[#0d0d0d] p-4 font-sans">
      <div className="text-center w-full max-w-md">
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-pink-300 mb-2 font-fancy text-xl"
        >
          For my Cutiepie :)
        </motion.p>
        <p className="text-gray-500 text-[10px] mb-8 uppercase tracking-[0.4em]">
          {isOpen ? "Swipe up to read full message" : "Tap the card to open"}
        </p>

        <motion.div
          layout
          onClick={handleOpen}
          className={`relative bg-white rounded-3xl shadow-2xl overflow-hidden mx-auto transition-all duration-700 ease-in-out ${
            isOpen ? "h-[600px]" : "h-[420px]"
          } w-full`}
        >
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* --- CARD FRONT SIDE --- */
              <motion.div
                key="front"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-between p-6 bg-white cursor-pointer"
              >
                <div className="w-full flex justify-between text-pink-200 text-xl">
                  <span>✦</span><span>✦</span>
                </div>

                {/* Front Image Area */}
                {/* <div className="w-full h-64 relative rounded-2xl overflow-hidden shadow-inner border border-gray-50">
                   <img 
                    src="/images/card-front.jpg" 
                    alt="New Year" 
                    className="w-full h-full object-cover"
                   />
                </div> */}

                <div className="text-center mb-4">
                  <h3 className="font-serif text-gray-400 uppercase tracking-[0.5em] text-[9px] mb-3">
                    Special Edition 2026
                  </h3>
                  <h1 className="font-serif text-3xl text-gray-800 font-bold leading-tight uppercase">
                    Happy New Year
                  </h1>
                  <span className="font-fancy text-4xl text-pink-500 block mt-1">
                    2026
                  </span>
                </div>

                <div className="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center border border-pink-100 mb-2">
                  <span className="text-pink-400 text-xl animate-pulse">❤</span>
                </div>
              </motion.div>
            ) : (
              /* --- CARD INSIDE (Scrollable) --- */
              <motion.div
                key="inside"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col bg-gradient-to-b from-white to-pink-50/30"
              >
                <div className="pt-8 pb-4 border-b border-pink-100 mx-8">
                   <h2 className="font-serif text-xl text-gray-800 italic">Dearest,</h2>
                </div>

                <div className="flex-1 overflow-y-auto p-8 text-left space-y-6 scrollbar-hide">
                  <p className="text-gray-700 text-lg leading-relaxed font-serif italic border-l-2 border-pink-300 pl-4">
                    "I hope this year brings you calm mornings, peaceful nights, and little moments that make you smile."
                  </p>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    May every challenge turn into strength, and every quiet day remind you of how special you truly are.
                  </p>
                  <p className="text-gray-600 leading-relaxed italic">
                    May this year be gentle with you, and give you everything your heart has been hoping for.
                  </p>
                  
                  <div className="pt-6 text-right">
                    <p className="font-fancy text-3xl text-pink-500">— Forever Yours ✨</p>
                  </div>

                  {/* WHATSAPP REPLY SECTION */}
                  <div className="mt-10 p-4 bg-white rounded-2xl border border-pink-100 shadow-sm">
                    <p className="text-[10px] text-pink-400 uppercase tracking-widest mb-2 font-bold">
                      Reply to me:
                    </p>
                    <textarea
                      value={userReply}
                      onChange={(e) => setUserReply(e.target.value)}
                      onClick={(e) => e.stopPropagation()} // Card band na ho jaye click karne pe
                      placeholder="Write something sweet..."
                      className="w-full p-3 rounded-xl border-none bg-gray-50 text-gray-700 text-sm focus:ring-1 focus:ring-pink-200 outline-none resize-none h-20"
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); sendToWhatsApp(); }}
                      className="w-full mt-3 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 text-sm"
                    >
                      Send Reply 💌
                    </button>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur-sm py-2 border-t border-pink-50">
                   <div className="w-12 h-1 bg-pink-100 rounded-full mx-auto" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
// "use client";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const initialCards = [
//   { id: 1, text: "Bad Days", color: "bg-pink-400" },
//   { id: 2, text: "Stress", color: "bg-yellow-400" },
//   { id: 3, text: "Work Load", color: "bg-blue-400" },
// ];

// export default function CardStack({ onComplete }: { onComplete: () => void }) {
//   const [cards, setCards] = useState(initialCards);

//   const removeCard = (id: number) => {
//     const remaining = cards.filter(c => c.id !== id);
//     setCards(remaining);
//     if (remaining.length === 0) setTimeout(onComplete, 800);
//   };

//   return (
//     <div className="h-screen flex flex-col items-center justify-center bg-black overflow-hidden relative">
//       <h2 className="text-white text-xl mb-12 text-center px-6">Something is waiting for you... <br/> <span className="text-gray-400 text-sm">Move the little distractions aside</span></h2>
//       <div className="relative w-64 h-80">
//         <AnimatePresence>
//           {cards.map((card) => (
//             <motion.div
//               key={card.id}
//               drag="x"
//               dragConstraints={{ left: 0, right: 0 }}
//               onDragEnd={(_, info) => Math.abs(info.offset.x) > 100 && removeCard(card.id)}
//               className={`absolute w-full h-full ${card.color} rounded-2xl shadow-2xl flex items-center justify-center text-black font-bold text-2xl cursor-grab active:cursor-grabbing`}
//               exit={{ x: 500, opacity: 0, rotate: 45 }}
//               whileDrag={{ scale: 1.05 }}
//             >
//               {card.text}
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const initialCards = [
  { id: 1, text: "Bad Days", color: "bg-pink-400", emoji: "☁️" },
  { id: 2, text: "Stress", color: "bg-yellow-400", emoji: "🧠" },
  { id: 3, text: "Work Load", color: "bg-blue-400", emoji: "💼" },
  { id: 4, text: "Distance", color: "bg-purple-400", emoji: "📍" },
];

export default function CardStack({ onComplete }: { onComplete: () => void }) {
  const [cards, setCards] = useState(initialCards);

  const removeCard = (id: number) => {
    const remaining = cards.filter(c => c.id !== id);
    setCards(remaining);
    if (remaining.length === 0) setTimeout(onComplete, 800);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black overflow-hidden relative">
      <div className="text-center z-10 mb-10 px-6">
        <h2 className="text-white text-2xl font-bold mb-2">Something is waiting for you...</h2>
        <p className="text-gray-400">Move the little distractions aside</p>
      </div>

      <div className="relative w-72 h-96">
        <AnimatePresence>
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              onDragEnd={(_, info) => {
                // Agar card ko 150px se zyada door phenka jaye toh remove kar do
                if (Math.abs(info.offset.x) > 150 || Math.abs(info.offset.y) > 150) {
                  removeCard(card.id);
                }
              }}
              className={`absolute w-full h-full ${card.color} rounded-3xl shadow-2xl flex flex-col items-center justify-center text-black p-6 cursor-grab active:cursor-grabbing border-4 border-white/30`}
              style={{ zIndex: cards.length - index }}
              exit={{ 
                x: Math.random() > 0.5 ? 500 : -500, 
                y: Math.random() > 0.5 ? 500 : -500, 
                opacity: 0, 
                rotate: 45 
              }}
              whileDrag={{ scale: 1.1, rotate: 5 }}
            >
              <span className="text-6xl mb-4">{card.emoji}</span>
              <span className="font-bold text-3xl uppercase tracking-tighter">{card.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Gift icon jo cards ke piche nazar aayega */}
        <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-50">
           <div className="text-8xl animate-bounce">🎁</div>
        </div>
      </div>
    </div>
  );
}
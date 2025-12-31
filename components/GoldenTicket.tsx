// "use client";
// import { motion } from "framer-motion";
// import { Ticket } from "lucide-react";

// export default function GoldenTicket({ onComplete }: { onComplete: () => void }) {
//   return (
//     <div className="h-screen flex flex-col items-center justify-center bg-black p-6 text-center">
//       <motion.div 
//         initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
//         animate={{ scale: 1, opacity: 1, rotate: 0 }}
//         transition={{ type: "spring", stiffness: 100 }}
//         className="relative group"
//       >
//         {/* Glowing Aura behind ticket */}
//         <div className="absolute -inset-4 bg-yellow-500/20 blur-xl rounded-full animate-pulse" />
        
//         <div className="relative w-full max-w-sm bg-gradient-to-br from-yellow-200 via-yellow-500 to-yellow-700 p-1 rounded-2xl shadow-[0_0_30px_rgba(234,179,8,0.3)]">
//           <div className="bg-[#1a1a1a] rounded-xl p-8 border border-yellow-400/30">
//             <div className="flex justify-between items-center mb-6">
//               <Ticket className="text-yellow-500 w-8 h-8" />
//               <span className="text-yellow-500/50 font-mono text-xs uppercase tracking-widest">No. 2026-001</span>
//             </div>
            
//             <h2 className="text-yellow-400 text-3xl font-black italic tracking-tighter mb-2 uppercase">Golden Ticket</h2>
//             <p className="text-gray-400 text-xs mb-6 tracking-widest uppercase font-semibold">Valid for every day ahead</p>
            
//             <div className="border-y border-yellow-500/20 py-6 mb-6">
//               <p className="text-white text-xl font-medium">"Unlimited Love & Smiles"</p>
//               <p className="text-yellow-600 text-xs mt-2 italic font-serif">No expiration date</p>
//             </div>
            
//             <button 
//               onClick={onComplete}
//               className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-lg transition-colors uppercase tracking-widest text-sm"
//             >
//               Claim Ticket
//             </button>
//           </div>
//         </div>
//       </motion.div>
//       <p className="mt-8 text-gray-500 text-xs uppercase tracking-[0.3em]">Special Gift for You</p>
//     </div>
//   );
// }


"use client";
import { motion } from "framer-motion";
import { Ticket } from "lucide-react";

export default function GoldenTicket({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black p-6 text-center">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="relative group"
      >
        {/* Glowing Aura behind ticket */}
        <div className="absolute -inset-4 bg-yellow-500/20 blur-xl rounded-full animate-pulse" />
        
        <div className="relative w-full max-w-sm bg-gradient-to-br from-yellow-200 via-yellow-500 to-yellow-700 p-1 rounded-2xl shadow-[0_0_30px_rgba(234,179,8,0.3)]">
          <div className="bg-[#1a1a1a] rounded-xl p-8 border border-yellow-400/30">
            <div className="flex justify-between items-center mb-6">
              <Ticket className="text-yellow-500 w-8 h-8" />
              <span className="text-yellow-500/50 font-mono text-xs uppercase tracking-widest">No. 2026-001</span>
            </div>
            
            <h2 className="text-yellow-400 text-3xl font-black italic tracking-tighter mb-2 uppercase">Golden Ticket</h2>
            <p className="text-gray-400 text-xs mb-6 tracking-widest uppercase font-semibold">Valid for every day ahead</p>
            
            <div className="border-y border-yellow-500/20 py-6 mb-6">
              <p className="text-white text-xl font-medium">"Unlimited Love & Smiles"</p>
              <p className="text-yellow-600 text-xs mt-2 italic font-serif">No expiration date</p>
            </div>
            
            <button 
              onClick={onComplete}
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-lg transition-colors uppercase tracking-widest text-sm"
            >
              Claim Ticket
            </button>
          </div>
        </div>
      </motion.div>
      <p className="mt-8 text-gray-500 text-xs uppercase tracking-[0.3em]">Special Gift for You</p>
    </div>
  );
}
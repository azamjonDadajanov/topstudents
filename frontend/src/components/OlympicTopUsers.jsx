import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PodiumCard from './podium';

const OlympicPodium = ({ users = [] }) => {
  const sorted = [...users].sort((a, b) => b.score - a.score).slice(0, 5);

  const displayOrder = [
    { u: sorted[4], r: 5, delay: 0.3 },
    { u: sorted[2], r: 3, delay: 0.15 },
    { u: sorted[0], r: 1, delay: 0 },
    { u: sorted[1], r: 2, delay: 0.075 },
    { u: sorted[3], r: 4, delay: 0.2 },
  ];

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-8 overflow-hidden relative font-sans">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 blur-[150px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full animate-pulse delay-700"></div>

      <div className="flex items-end justify-center w-full max-w-5xl gap-3 md:gap-8 relative z-10 pb-10">
        <AnimatePresence mode="popLayout">
          {displayOrder.map((item) => (
            item.u && (
              <motion.div
                key={item.u.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                transition={{ 
                  layout: { type: 'spring', stiffness: 80, damping: 15 },
                  opacity: { duration: 0.5 },
                  y: { type: 'spring', stiffness: 50, damping: 10, delay: item.delay }
                }}
              >
                <PodiumCard user={item.u} rank={item.r} />
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      <div className="relative w-full max-w-4xl h-4">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent h-[1px]"></div>
      </div>
    </div>
  );
};

export default OlympicPodium;

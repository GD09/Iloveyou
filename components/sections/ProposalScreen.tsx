'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { BiHeart } from '@/components/ui/Icons';

interface ProposalScreenProps {
  onAccept: () => void;
}

export default function ProposalScreen({ onAccept }: ProposalScreenProps) {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);

  const moveNoButton = () => {
    // Generate random offset within screen bounds
    const randomX = Math.floor(Math.random() * 260) - 130;
    const randomY = Math.floor(Math.random() * 260) - 130;
    setNoPosition({ x: randomX, y: randomY });
    setHoverCount((prev) => prev + 1);
  };

  const handleYes = () => {
    setAccepted(true);

    // Confetti celebration burst
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FF4D8D', '#FF7EB3', '#6A1B9A', '#FFFFFF'],
    });

    setTimeout(() => {
      onAccept();
    }, 2200);
  };

  const noPhrases = [
    "No 😢",
    "Are you sure? 🥺",
    "Think again! 💖",
    "Nice try! 😉",
    "Can't catch me! 🏃‍♀️",
    "You must say YES! ❤️",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8FC] p-4 text-center overflow-hidden select-none"
    >
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FF7EB3]/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main Proposal Card */}
      <div className="relative z-10 w-full max-w-md glass-panel rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/80 backdrop-blur-2xl flex flex-col items-center">
        {/* Animated Heart Emoji */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-6xl md:text-7xl mb-4 filter drop-shadow-[0_10px_25px_rgba(255,77,141,0.4)]"
        >
          {accepted ? '💖' : '🌹'}
        </motion.div>

        {!accepted ? (
          <>
            <h1 className="font-serif font-extrabold text-2xl sm:text-4xl text-[#222222] mb-2 leading-tight">
              Will You Be My <br />
              <span className="bg-gradient-to-r from-[#222222] via-[#6A1B9A] to-[#FF4D8D] bg-clip-text text-transparent">
                Girlfriend? ❤️
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-[#222222]/80 font-sans mb-8">
              There is only one right answer in the world...
            </p>

            {/* Action Buttons Container */}
            <div className="relative flex items-center justify-center gap-4 w-full min-h-[60px]">
              {/* SMALL YES BUTTON */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleYes}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF4D8D] to-[#FF7EB3] text-white text-xs sm:text-sm font-serif font-bold tracking-wide shadow-md hover:shadow-lg cursor-pointer border border-white flex items-center gap-1.5 z-20"
              >
                <BiHeart size={14} className="animate-pulse" />
                Yes! ❤️
              </motion.button>

              {/* RUNAWAY NO BUTTON */}
              <motion.button
                animate={{ x: noPosition.x, y: noPosition.y }}
                transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                onTouchStart={moveNoButton}
                className="px-5 py-2.5 rounded-full bg-gray-200/80 text-gray-700 font-semibold text-xs sm:text-sm shadow-xs border border-gray-300 cursor-pointer select-none z-10"
              >
                {noPhrases[hoverCount % noPhrases.length]}
              </motion.button>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-3"
          >
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#FF4D8D]">
              I KNEW YOU'D SAY YES! 🎉❤️
            </h2>
            <p className="text-sm text-[#6A1B9A] font-medium italic">
              You've officially made me the happiest person alive...
            </p>
            <p className="text-[10px] font-mono text-[#222222]/60 uppercase tracking-widest pt-2">
              Opening our love story... ✨
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

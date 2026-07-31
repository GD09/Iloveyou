'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

interface ParticleData {
  id: number;
  x: string;
  y: string;
  scale: number;
  opacity: number;
  duration: number;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  const [particles, setParticles] = useState<ParticleData[]>([]);

  const loadingPhrases = [
    "Loading our memories...",
    "Gathering sweet moments...",
    "Unfolding love letters...",
    "Preparing your surprise...",
    "Almost ready for you..."
  ];

  useEffect(() => {
    // Generate deterministic particles on client mount to prevent SSR hydration mismatch
    const generatedParticles: ParticleData[] = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: `${(i * 17) % 100}%`,
      y: `${(i * 23) % 100}%`,
      scale: 0.4 + (i % 3) * 0.2,
      opacity: 0.3 + (i % 4) * 0.15,
      duration: 3 + (i % 4) * 1.5,
    }));
    setParticles(generatedParticles);

    // Progress counter animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 600);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return next > 100 ? 100 : next;
      });
    }, 120);

    // Text rotation
    const textInterval = setInterval(() => {
      setLoadingTextIndex((prev) => (prev + 1) % loadingPhrases.length);
    }, 1200);

    return () => {
      clearInterval(interval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8FC] overflow-hidden"
    >
      {/* Ambient background particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{
              x: p.x,
              y: p.y,
              scale: p.scale,
              opacity: p.opacity,
            }}
            animate={{
              y: [null, '-30px', '30px'],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            className="absolute text-pink-300/40 text-xl select-none"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Main Animated Heart Container */}
      <div className="relative flex flex-col items-center z-10 max-w-sm px-6 text-center">
        <motion.div
          animate={{
            scale: [1, 1.25, 1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative text-7xl md:text-8xl mb-6 filter drop-shadow-[0_10px_25px_rgba(255,77,141,0.4)]"
        >
          💖
          <div className="absolute inset-0 blur-xl bg-[#FF4D8D]/30 rounded-full -z-10" />
        </motion.div>

        {/* Dynamic Loading Text */}
        <div className="h-8 mb-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={loadingTextIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-base md:text-lg font-serif text-[#222222]/80 tracking-wide font-medium"
            >
              {loadingPhrases[loadingTextIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Glowing Progress Bar */}
        <div className="w-full h-2.5 bg-pink-100 rounded-full overflow-hidden p-0.5 shadow-inner border border-pink-200/50 mb-3">
          <motion.div
            className="h-full bg-gradient-to-r from-[#FF7EB3] via-[#FF4D8D] to-[#6A1B9A] rounded-full shadow-[0_0_12px_rgba(255,77,141,0.6)]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>

        {/* Progress Percentage */}
        <span className="text-xs font-mono text-[#6A1B9A]/70 font-semibold tracking-wider">
          {progress}%
        </span>
      </div>
    </motion.div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface StarParticle {
  id: number;
  x: string;
  y: string;
  scale: number;
  opacity: number;
  duration: number;
  delay: number;
}

interface LanternParticle {
  id: number;
  x: string;
  scale: number;
  duration: number;
  delay: number;
}

export default function EndingSection() {
  const [stars, setStars] = useState<StarParticle[]>([]);
  const [lanterns, setLanterns] = useState<LanternParticle[]>([]);

  useEffect(() => {
    // Generate deterministic particles on client mount to avoid SSR hydration mismatch
    const generatedStars: StarParticle[] = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: `${(i * 13) % 100}%`,
      y: `${(i * 17) % 100}%`,
      scale: 0.3 + (i % 4) * 0.2,
      opacity: 0.2 + (i % 3) * 0.3,
      duration: 2 + (i % 5),
      delay: (i % 4) * 0.5,
    }));
    setStars(generatedStars);

    const generatedLanterns: LanternParticle[] = Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      x: `${10 + i * 9}%`,
      scale: 0.6 + (i % 3) * 0.2,
      duration: 16 + (i % 4) * 4,
      delay: i * 1.8,
    }));
    setLanterns(generatedLanterns);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#1A0B2E] via-[#2A0845] to-[#0D021A] text-white flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Glowing Moon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: -50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute top-16 right-12 w-28 h-28 rounded-full bg-gradient-to-tr from-amber-100 via-pink-100 to-white shadow-[0_0_80px_rgba(255,255,255,0.8)] border border-white/40 pointer-events-none"
      />

      {/* Twinkling Stars Background */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            initial={{
              x: star.x,
              y: star.y,
              scale: star.scale,
              opacity: star.opacity,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: star.delay,
            }}
            className="absolute w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.9)]"
          />
        ))}
      </div>

      {/* Floating Sky Lanterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {lanterns.map((l) => (
          <motion.div
            key={l.id}
            initial={{
              x: l.x,
              y: '110vh',
              scale: l.scale,
              opacity: 0.6,
            }}
            animate={{
              y: '-20vh',
            }}
            transition={{
              duration: l.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: l.delay,
            }}
            className="absolute flex flex-col items-center"
          >
            <div className="w-8 h-12 rounded-t-xl bg-gradient-to-t from-orange-500 via-amber-400 to-amber-200 shadow-[0_0_25px_rgba(251,191,36,0.9)] border border-amber-200/50" />
            <div className="w-4 h-2 bg-orange-600 rounded-b-md shadow-inner" />
          </motion.div>
        ))}
      </div>

      {/* Final Heart Centered Message Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 max-w-2xl px-8 py-14 rounded-3xl glass-panel-dark border border-pink-500/30 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-6xl sm:text-7xl mb-6 filter drop-shadow-[0_0_20px_rgba(255,77,141,0.8)]"
        >
          ❤️
        </motion.div>

        <h2 className="text-4xl sm:text-6xl font-serif font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 mb-4 tracking-tight">
          Happy Girlfriend Day ❤️
        </h2>

        <p className="text-xl sm:text-2xl font-serif italic text-pink-100/90 mb-6 font-medium">
          Thank you for existing.
        </p>

        <p className="text-2xl sm:text-4xl font-handwriting text-[#FF7EB3] font-bold tracking-wider">
          I love you.
        </p>
      </motion.div>

      {/* Footer copyright / signature */}
      <div className="absolute bottom-6 text-xs font-mono opacity-50 tracking-widest uppercase">
        Made with ❤️ forever and ever
      </div>
    </section>
  );
}

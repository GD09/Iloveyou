'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BiSparkles, BiPointer } from '@/components/ui/Icons';

interface BloomItem {
  id: number;
  x: number;
  y: number;
  type: 'flower' | 'heart' | 'butterfly' | 'sparkle';
  symbol: string;
  size: number;
  rotation: number;
}

export default function HeartGardenSection() {
  const [blooms, setBlooms] = useState<BloomItem[]>([]);

  const symbols = ['🌸', '🌺', '🌹', '🌷', '❤️', '💖', '🦋', '✨', '💐'];

  const handleGardenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newItems: BloomItem[] = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      x: x + (Math.random() * 60 - 30),
      y: y + (Math.random() * 60 - 30),
      type: i % 2 === 0 ? 'flower' : 'heart',
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      size: Math.random() * 20 + 24,
      rotation: Math.random() * 40 - 20,
    }));

    setBlooms((prev) => [...prev.slice(-30), ...newItems]);
  };

  return (
    <section className="relative py-28 px-4 max-w-6xl mx-auto text-center">
      <div className="mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6A1B9A]/10 text-[#6A1B9A] text-xs uppercase tracking-widest font-semibold mb-4 border border-[#6A1B9A]/30"
        >
          <BiSparkles /> Interactive Playground
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]"
        >
          Our Interactive <span className="text-[#FF4D8D]">Heart Garden</span>
        </motion.h2>

        <p className="mt-3 text-sm md:text-base text-[#222222]/70 flex items-center justify-center gap-2">
          <BiPointer className="text-[#FF4D8D] text-lg animate-bounce" /> Click anywhere below to grow flowers, hearts, & butterflies!
        </p>
      </div>

      <div
        onClick={handleGardenClick}
        className="relative h-96 sm:h-[450px] w-full rounded-3xl glass-panel shadow-2xl border border-white/90 overflow-hidden cursor-crosshair flex items-center justify-center select-none group"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-pink-50/50 via-purple-50/30 to-pink-100/40 pointer-events-none" />

        <div className="text-center z-10 pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity">
          <span className="text-5xl md:text-6xl mb-2 block">🌿🌸💖</span>
          <p className="font-serif italic text-lg md:text-xl text-[#222222]">
            Tap or click to plant our garden of love...
          </p>
        </div>

        <AnimatePresence>
          {blooms.map((item) => (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                scale: 0,
                x: item.x,
                y: item.y,
                rotate: item.rotation,
              }}
              animate={{
                opacity: [0, 1, 0.9],
                scale: [0, 1.3, 1],
                y: item.y - (item.symbol === '🦋' ? 50 : 20),
              }}
              exit={{ opacity: 0, scale: 0.2 }}
              transition={{ duration: 0.8, ease: 'backOut' }}
              className="absolute pointer-events-none filter drop-shadow-md"
              style={{
                left: 0,
                top: 0,
                fontSize: `${item.size}px`,
              }}
            >
              {item.symbol}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

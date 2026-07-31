'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BiChevronDown } from '@/components/ui/Icons';

interface HeroHeartParticle {
  id: number;
  x: string;
  scale: number;
  opacity: number;
  duration: number;
  delay: number;
}

export default function HeroSection() {
  const fullText = "Happy Girlfriend Day ❤️";
  const [displayText, setDisplayText] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [particles, setParticles] = useState<HeroHeartParticle[]>([]);

  useEffect(() => {
    const items: HeroHeartParticle[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: `${(i * 7) % 100}%`,
      scale: 0.5 + (i % 3) * 0.3,
      opacity: 0.3 + (i % 4) * 0.15,
      duration: 10 + (i % 5) * 3,
      delay: (i % 4) * 1.5,
    }));
    setParticles(items);

    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
        setIsTypingDone(true);
      }
    }, 110);

    return () => clearInterval(timer);
  }, []);

  const scrollToNextSection = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden aurora-bg">
      {/* Ambient Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{
              x: p.x,
              y: '110vh',
              scale: p.scale,
              opacity: p.opacity,
            }}
            animate={{
              y: '-10vh',
              rotate: [0, 15, -15, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: p.delay,
            }}
            className="absolute text-pink-400/40 select-none text-2xl md:text-3xl filter drop-shadow-sm"
          >
            {p.id % 2 === 0 ? '❤️' : '💖'}
          </motion.div>
        ))}
      </div>

      {/* Main Glass Center Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl px-8 py-14 rounded-3xl glass-panel shadow-[0_20px_60px_rgba(255,77,141,0.15)] border border-white/60 backdrop-blur-2xl"
      >
        {/* Subtle Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF7EB3]/15 border border-[#FF4D8D]/30 text-[#6A1B9A] text-xs uppercase tracking-widest font-semibold mb-6 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#FF4D8D] animate-ping" />
          A Dedicated Love Story
        </motion.div>

        {/* Typing Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-extrabold tracking-tight text-[#222222] mb-6 leading-tight min-h-[1.2em]">
          <span className="bg-gradient-to-r from-[#222222] via-[#6A1B9A] to-[#FF4D8D] bg-clip-text text-transparent">
            {displayText}
          </span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
            className="inline-block w-1.5 h-10 md:h-14 ml-2 bg-[#FF4D8D] align-middle rounded-full"
          />
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: isTypingDone ? 1 : 0, y: isTypingDone ? 0 : 15 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-lg sm:text-xl md:text-2xl text-[#222222]/80 font-sans font-light max-w-2xl mx-auto leading-relaxed"
        >
          This website was made for only <span className="font-serif italic font-semibold text-[#FF4D8D]">one person</span> in the entire universe.
        </motion.p>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={scrollToNextSection}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1.5, duration: 1 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-6 z-10 flex flex-col items-center gap-1 text-[#6A1B9A]/80 hover:text-[#FF4D8D] transition-colors cursor-pointer group"
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold text-[#222222]/60 group-hover:text-[#FF4D8D]">
          Scroll to explore
        </span>
        <div className="w-7 h-7 rounded-full glass-panel flex items-center justify-center border border-[#FF7EB3]/40 group-hover:scale-110 transition-transform shadow-xs">
          <BiChevronDown className="w-3.5 h-3.5 text-[#FF4D8D]" />
        </div>
      </motion.button>
    </section>
  );
}

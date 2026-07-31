'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { BiGift, BiX } from '@/components/ui/Icons';

export default function FinalSurpriseSection() {
  const [isShaking, setIsShaking] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleButtonClick = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 800);

    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#FF4D8D', '#FF7EB3', '#6A1B9A'],
    });

    fire(0.2, {
      spread: 60,
      colors: ['#FF4D8D', '#FFFFFF', '#FF7EB3'],
    });

    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      colors: ['#6A1B9A', '#FF4D8D'],
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });

    setTimeout(() => {
      setShowPopup(true);
    }, 400);
  };

  return (
    <section
      className={`relative py-28 px-4 max-w-4xl mx-auto text-center transition-transform ${
        isShaking ? 'animate-bounce' : ''
      }`}
    >
      <div className="mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF4D8D]/10 text-[#FF4D8D] text-xs uppercase tracking-widest font-semibold mb-4 border border-[#FF4D8D]/30"
        >
          <BiGift /> Secret Temptation
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]"
        >
          The Ultimate <span className="text-[#FF4D8D]">Surprise</span>
        </motion.h2>
        <p className="mt-3 text-sm md:text-base text-[#222222]/70">
          Curiosity killed the cat... but love built this button!
        </p>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="flex justify-center"
      >
        <motion.button
          onClick={handleButtonClick}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          animate={{
            boxShadow: [
              '0 0 20px rgba(255, 77, 141, 0.4)',
              '0 0 50px rgba(255, 77, 141, 0.8)',
              '0 0 20px rgba(255, 77, 141, 0.4)',
            ],
          }}
          transition={{
            boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="px-12 py-6 rounded-full bg-gradient-to-r from-[#FF4D8D] via-[#FF7EB3] to-[#6A1B9A] text-white text-2xl sm:text-3xl font-serif font-bold tracking-wider cursor-pointer border-4 border-white/80 shadow-2xl relative group overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-3">
            🚨 Don't Click! 🚨
          </span>
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPopup(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.5, y: 50, rotate: -5 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full glass-panel-dark rounded-3xl p-8 sm:p-10 text-center text-white border border-pink-400/40 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <BiX className="text-xl" />
              </button>

              <div className="text-6xl mb-4 animate-bounce">💖</div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#FF7EB3] mb-4">
                You Couldn't Resist!
              </h3>

              <p className="text-base text-pink-100/90 leading-relaxed font-sans mb-6">
                You found the secret surprise! You are the sweetest, most amazing, and most gorgeous girl in the whole wide world! I love you so much! ❤️
              </p>

              <button
                onClick={() => setShowPopup(false)}
                className="px-6 py-2.5 rounded-full bg-[#FF4D8D] text-white font-semibold text-sm hover:bg-[#FF7EB3] transition-colors shadow-lg cursor-pointer"
              >
                I Love You Too! ❤️
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

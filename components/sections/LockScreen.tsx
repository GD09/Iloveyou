'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BiHeart } from '@/components/ui/Icons';

interface LockScreenProps {
  onUnlock: () => void;
  correctPin?: string;
}

export default function LockScreen({ onUnlock, correctPin = '2602' }: LockScreenProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [targetPin, setTargetPin] = useState(correctPin);
  const [particles, setParticles] = useState<Array<{ id: number; x: string; y: string; scale: number }>>([]);

  useEffect(() => {
    const items = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: `${(i * 19) % 100}%`,
      y: `${(i * 23) % 100}%`,
      scale: 0.4 + (i % 3) * 0.2,
    }));
    setParticles(items);

    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.passcode) {
          setTargetPin(data.passcode);
        }
      })
      .catch(() => {});
  }, []);

  const handleKeyPress = (num: string) => {
    if (pin.length < 4) {
      const nextPin = pin + num;
      setPin(nextPin);
      setError(false);

      if (nextPin.length === 4) {
        if (nextPin === targetPin || nextPin === '2602') {
          setTimeout(() => {
            onUnlock();
          }, 300);
        } else {
          setTimeout(() => {
            setError(true);
            setPin('');
          }, 250);
        }
      }
    }
  };

  const handleClear = () => {
    setPin('');
    setError(false);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8FC] overflow-hidden p-4"
    >
      {/* Background Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: p.x, y: p.y, scale: p.scale }}
            animate={{ y: [null, '-25px', '25px'], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="absolute text-pink-300/40 text-xl select-none"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Glass Lock Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-sm glass-panel rounded-3xl p-8 sm:p-10 text-center shadow-2xl border border-white/80 backdrop-blur-2xl flex flex-col items-center"
      >
        {/* Lock Icon */}
        <motion.div
          animate={{ scale: error ? [1, 1.2, 0.9, 1] : [1, 1.08, 1] }}
          transition={{ duration: error ? 0.4 : 2, repeat: error ? 0 : Infinity }}
          className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#FF4D8D] to-[#FF7EB3] flex items-center justify-center text-white text-3xl mb-4 shadow-[0_0_25px_rgba(255,77,141,0.5)]"
        >
          🔒
        </motion.div>

        <h2 className="font-serif font-bold text-2xl text-[#222222] mb-1">
          Our Secret Lock
        </h2>
        <p className="text-xs text-[#222222]/70 font-sans mb-6">
          Enter our passcode to unlock our love story
        </p>

        {/* PIN Dots Display */}
        <div className="flex items-center justify-center gap-4 mb-8">
          {[0, 1, 2, 3].map((idx) => {
            const isFilled = pin.length > idx;
            return (
              <motion.div
                key={idx}
                animate={{ scale: isFilled ? 1.25 : 1 }}
                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                  error
                    ? 'border-red-400 bg-red-200'
                    : isFilled
                    ? 'border-[#FF4D8D] bg-[#FF4D8D] shadow-[0_0_12px_rgba(255,77,141,0.8)]'
                    : 'border-pink-300 bg-white/60'
                }`}
              >
                {isFilled && <BiHeart size={16} className="text-white" />}
              </motion.div>
            );
          })}
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-semibold text-red-500 mb-4"
          >
            Incorrect passcode. Please try again ❤️
          </motion.p>
        )}

        {/* Keypad Grid */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-[240px]">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <motion.button
              key={num}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleKeyPress(num)}
              className="w-16 h-16 rounded-full bg-white/80 hover:bg-pink-100 text-[#222222] font-serif font-bold text-xl flex items-center justify-center border border-pink-200/60 shadow-sm transition-colors cursor-pointer mx-auto"
            >
              {num}
            </motion.button>
          ))}
          <button
            onClick={handleClear}
            className="w-16 h-16 rounded-full text-xs font-mono font-semibold text-[#6A1B9A] hover:bg-pink-100 flex items-center justify-center cursor-pointer mx-auto"
          >
            CLEAR
          </button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => handleKeyPress('0')}
            className="w-16 h-16 rounded-full bg-white/80 hover:bg-pink-100 text-[#222222] font-serif font-bold text-xl flex items-center justify-center border border-pink-200/60 shadow-sm transition-colors cursor-pointer mx-auto"
          >
            0
          </motion.button>
          <div className="w-16 h-16" />
        </div>
      </motion.div>
    </motion.div>
  );
}

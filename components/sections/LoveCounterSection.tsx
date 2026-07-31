'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BiTimeFive, BiHeart } from '@/components/ui/Icons';

interface LoveCounterSectionProps {
  startDate?: string;
}

export default function LoveCounterSection({ startDate: initialStartDate = '2024-02-14' }: LoveCounterSectionProps) {
  const [activeStartDate, setActiveStartDate] = useState(initialStartDate);
  const [timeElapsed, setTimeElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.startDate) {
          setActiveStartDate(data.startDate);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const start = new Date(activeStartDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = Math.max(0, now - start);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeElapsed({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [activeStartDate]);

  const timeUnits = [
    { label: 'Days', value: timeElapsed.days },
    { label: 'Hours', value: timeElapsed.hours },
    { label: 'Minutes', value: timeElapsed.minutes },
    { label: 'Seconds', value: timeElapsed.seconds },
  ];

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
      <div className="glass-panel rounded-3xl p-8 sm:p-14 shadow-2xl border border-white/70 backdrop-blur-2xl relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-[#FF7EB3]/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-[#6A1B9A]/15 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF4D8D]/10 text-[#FF4D8D] text-xs uppercase tracking-widest font-semibold mb-4 border border-[#FF4D8D]/30"
        >
          <BiTimeFive /> Time Spent Loving You
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222] mb-4"
        >
          Every Second With <span className="text-[#FF4D8D]">You</span> Counts
        </motion.h2>

        <p className="text-sm sm:text-base text-[#222222]/70 max-w-xl mx-auto mb-12 font-sans">
          We have been sharing smiles, laughter, and endless love for:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 relative z-10">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center border border-white/90 shadow-md group hover:border-[#FF4D8D]/40"
            >
              <div className="relative mb-2">
                <motion.span
                  key={unit.value}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-4xl sm:text-6xl font-serif font-extrabold bg-gradient-to-b from-[#222222] via-[#6A1B9A] to-[#FF4D8D] bg-clip-text text-transparent"
                >
                  {String(unit.value).padStart(2, '0')}
                </motion.span>
              </div>

              <span className="text-xs uppercase tracking-widest font-mono font-semibold text-[#6A1B9A]">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 inline-flex items-center gap-2 text-xs font-serif italic text-[#222222]/70">
          <BiHeart className="text-[#FF4D8D] text-sm animate-bounce" />
          ...and counting towards an infinite eternity
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { finalLetterContent as defaultLetter } from '@/data/messages';
import { BiHeart, BiFeather } from '@/components/ui/Icons';

interface FinalLetterSectionProps {
  onLetterActive?: (active: boolean) => void;
}

export default function FinalLetterSection({ onLetterActive }: FinalLetterSectionProps) {
  const [letterText, setLetterText] = useState(defaultLetter);
  const [displayedLength, setDisplayedLength] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.finalLetter) {
          setLetterText(data.finalLetter);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!isInView) return;

    onLetterActive?.(true);

    const timer = setInterval(() => {
      setDisplayedLength((prev) => {
        if (prev >= letterText.length) {
          clearInterval(timer);
          return letterText.length;
        }
        return prev + 2;
      });
    }, 45);

    return () => {
      clearInterval(timer);
      onLetterActive?.(false);
    };
  }, [isInView, letterText, onLetterActive]);

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF4D8D]/10 text-[#FF4D8D] text-xs uppercase tracking-widest font-semibold mb-4 border border-[#FF4D8D]/30"
        >
          <BiFeather /> Handwritten From The Heart
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]"
        >
          My Final <span className="text-[#FF4D8D]">Love Letter</span>
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        onViewportEnter={() => setIsInView(true)}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-[#FFFBF7] rounded-3xl p-8 sm:p-14 shadow-2xl border border-pink-200/80 overflow-hidden text-left"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF7EB3]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 font-handwriting text-xl sm:text-2xl md:text-3xl text-[#222222] leading-relaxed whitespace-pre-line tracking-wide">
          {letterText.slice(0, displayedLength)}
          {displayedLength < letterText.length && (
            <span className="inline-block w-2 h-7 ml-1 bg-[#FF4D8D] animate-pulse align-middle rounded" />
          )}
        </div>

        <div className="mt-12 text-right text-sm font-serif italic text-[#6A1B9A] flex items-center justify-end gap-1.5">
          <BiHeart className="text-[#FF4D8D]" /> Forever & Always Yours
        </div>
      </motion.div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { secretEnvelopes, SecretEnvelope } from '@/data/messages';
import { BiEnvelope, BiX, BiHeart } from '@/components/ui/Icons';

export default function SecretLettersSection() {
  const [activeEnvelope, setActiveEnvelope] = useState<SecretEnvelope | null>(null);

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
      <div className="mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF4D8D]/10 text-[#FF4D8D] text-xs uppercase tracking-widest font-semibold mb-4 border border-[#FF4D8D]/30"
        >
          <BiEnvelope /> Confidential Love Notes
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]"
        >
          Floating <span className="text-[#FF4D8D]">Secret Letters</span>
        </motion.h2>

        <p className="mt-3 text-sm md:text-base text-[#222222]/70">
          Click any envelope to break the wax seal and unfold your secret letter
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {secretEnvelopes.map((env, index) => (
          <motion.div
            key={env.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            onClick={() => setActiveEnvelope(env)}
            className="cursor-pointer glass-card rounded-3xl p-8 flex flex-col items-center justify-between shadow-xl border border-white/80 relative overflow-hidden group"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#FF4D8D]/10 border border-[#FF4D8D]/30 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
              {env.stampIcon}
            </div>

            <h3 className="font-serif font-bold text-xl text-[#222222] mb-2 group-hover:text-[#FF4D8D] transition-colors">
              {env.title}
            </h3>

            <p className="text-xs text-[#222222]/60 italic mb-6">
              From: {env.sender}
            </p>

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF4D8D] uppercase tracking-wider bg-pink-50 px-4 py-2 rounded-full border border-pink-200/50">
              Open Letter 💌
            </span>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeEnvelope && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEnvelope(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.7, y: 50, rotateX: 30 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-[#FFF8FC] rounded-3xl p-8 sm:p-10 shadow-2xl border border-pink-200 text-left font-sans"
            >
              <button
                onClick={() => setActiveEnvelope(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-pink-100 hover:bg-pink-200 flex items-center justify-center text-gray-700 transition-colors cursor-pointer"
              >
                <BiX className="text-xl" />
              </button>

              <div className="flex items-center gap-3 mb-6 border-b border-pink-200/60 pb-4">
                <span className="text-3xl">{activeEnvelope.stampIcon}</span>
                <div>
                  <h4 className="font-serif font-bold text-2xl text-[#222222]">
                    {activeEnvelope.title}
                  </h4>
                  <span className="text-xs font-mono text-[#6A1B9A]">
                    From: {activeEnvelope.sender}
                  </span>
                </div>
              </div>

              <div className="bg-white/80 rounded-2xl p-6 shadow-inner border border-pink-100 mb-6">
                <p className="font-serif text-base sm:text-lg leading-relaxed text-[#222222]/90 italic">
                  "{activeEnvelope.message}"
                </p>
              </div>

              <div className="text-right text-xs font-serif font-bold text-[#FF4D8D] flex items-center justify-end gap-1">
                <BiHeart /> Sealed with love
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

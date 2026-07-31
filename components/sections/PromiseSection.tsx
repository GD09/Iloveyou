'use client';

import { motion } from 'framer-motion';
import { promises } from '@/data/promises';
import { BiBookHeart, BiCheckDouble } from '@/components/ui/Icons';

export default function PromiseSection() {
  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6A1B9A]/10 text-[#6A1B9A] text-xs uppercase tracking-widest font-semibold mb-4 border border-[#6A1B9A]/30"
        >
          <BiBookHeart /> Sacred Vows
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222]"
        >
          My Promises To <span className="text-[#FF4D8D]">You</span>
        </motion.h2>
        <p className="mt-3 text-sm md:text-base text-[#222222]/70 font-sans">
          Written on the parchment of my heart
        </p>
      </div>

      <div className="relative bg-[#FFFDF9] rounded-3xl p-8 sm:p-14 shadow-2xl border border-yellow-200/80 overflow-hidden">
        <div className="absolute top-0 bottom-0 left-12 sm:left-20 w-0.5 bg-red-300/60 z-10" />

        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: 'linear-gradient(transparent 31px, #94a3b8 32px)',
            backgroundSize: '100% 32px',
          }}
        />

        <div className="relative z-20 space-y-10 pl-8 sm:pl-16">
          {promises.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="flex items-start gap-4 group"
            >
              <div className="mt-1 text-[#FF4D8D] text-xl shrink-0">
                <BiCheckDouble />
              </div>

              <div>
                <h3 className="font-handwriting text-2xl sm:text-3xl font-bold text-[#6A1B9A] mb-1 group-hover:text-[#FF4D8D] transition-colors">
                  {item.title}
                </h3>
                <p className="font-serif text-base sm:text-lg text-[#222222]/80 leading-relaxed italic">
                  "{item.promise}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

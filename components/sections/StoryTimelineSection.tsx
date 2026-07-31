'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { timelineMemories } from '@/data/memories';
import { BiHeart, BiMapPin, BiSparkles } from '@/components/ui/Icons';

export default function StoryTimelineSection() {
  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF4D8D]/10 text-[#FF4D8D] text-xs uppercase tracking-widest font-semibold mb-4 border border-[#FF4D8D]/20"
        >
          <BiSparkles className="w-3.5 h-3.5" /> Our Journey Together
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222] tracking-tight"
        >
          How We Became <span className="text-[#FF4D8D]">Us</span>
        </motion.h2>
      </div>

      {/* Vertical Animated Timeline Line */}
      <div className="relative">
        <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-[#FF7EB3] via-[#FF4D8D] to-[#6A1B9A] rounded-full hidden md:block opacity-60 shadow-[0_0_15px_rgba(255,77,141,0.5)]" />

        <div className="space-y-16 md:space-y-24">
          {timelineMemories.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50, x: isEven ? -30 : 30 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col md:flex-row items-center ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-1/2 p-2">
                  <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl border border-white/80 hover:border-[#FF7EB3]/50 transition-all duration-500 relative group overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#FF7EB3]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />

                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#6A1B9A]/10 text-[#6A1B9A]">
                        {item.tag}
                      </span>
                      <span className="text-xs font-medium text-[#222222]/60 font-mono">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] mb-2 group-hover:text-[#FF4D8D] transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-sm font-medium text-[#6A1B9A] mb-4 italic">
                      {item.subtitle}
                    </p>

                    <p className="text-sm text-[#222222]/80 leading-relaxed mb-6 font-sans">
                      {item.description}
                    </p>

                    {item.image && (
                      <div className="relative h-44 w-full rounded-2xl overflow-hidden shadow-inner mb-4">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    )}

                    {item.location && (
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#222222]/60">
                        <BiMapPin className="w-3.5 h-3.5 text-[#FF4D8D] shrink-0" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="absolute left-1/2 transform -translate-x-1/2 z-20 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white border-2 border-[#FF4D8D] shadow-[0_0_20px_rgba(255,77,141,0.4)] text-[#FF4D8D]">
                  <BiHeart className="w-4 h-4 animate-pulse" />
                </div>

                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

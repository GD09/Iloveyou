'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { reasons } from '@/data/reasons';
import { BiHeart, BiSparkles } from '@/components/ui/Icons';

export default function ReasonsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const ITEMS_PER_PAGE = 12;

  const categories = [
    { id: 'all', label: 'All 100 Reasons' },
    { id: 'personality', label: 'Personality' },
    { id: 'smile', label: 'Smile & Laughter' },
    { id: 'moments', label: 'Cute Moments' },
    { id: 'deep', label: 'Deep Connection' },
    { id: 'memories', label: 'Shared Memories' },
  ];

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const filteredReasons = reasons.filter((item) => {
    return selectedCategory === 'all' || item.category === selectedCategory;
  });

  const totalPages = Math.ceil(filteredReasons.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedReasons = filteredReasons.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      {/* Header */}
      <div className="mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF4D8D]/10 text-[#FF4D8D] text-xs uppercase tracking-widest font-semibold mb-4 border border-[#FF4D8D]/30"
        >
          <BiSparkles /> 100 Reasons Why I Love You
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222] mb-4"
        >
          100 Reasons You Are <span className="text-[#FF4D8D]">My Everything</span>
        </motion.h2>

        <p className="text-sm sm:text-base text-[#222222]/70 max-w-xl mx-auto font-sans">
          Every single reason why my heart belongs to you
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryChange(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-[#FF4D8D] text-white shadow-sm scale-105'
                : 'glass-panel text-[#6A1B9A] hover:bg-pink-100/50 border border-pink-200/60'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 min-h-[480px]">
        <AnimatePresence mode="wait">
          {paginatedReasons.map((reason) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between items-start text-left border border-white/90 shadow-md hover:border-[#FF4D8D]/50 hover:shadow-xl transition-all min-h-[220px]"
            >
              <div className="flex items-center justify-between w-full mb-3">
                <span className="w-8 h-8 rounded-full bg-[#FF7EB3]/15 text-[#FF4D8D] font-mono font-bold text-xs flex items-center justify-center border border-[#FF4D8D]/20">
                  #{reason.id}
                </span>
                <BiHeart className="text-[#FF4D8D]" />
              </div>

              <div className="space-y-2 mb-4">
                <h3 className="font-serif font-bold text-base text-[#222222] leading-snug">
                  {reason.title}
                </h3>
                <p className="font-sans text-xs text-[#222222]/80 leading-relaxed font-light">
                  "{reason.description}"
                </p>
              </div>

              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#6A1B9A] bg-[#6A1B9A]/10 px-2.5 py-1 rounded-full">
                {reason.category}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {/* Previous Button */}
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              currentPage === 1
                ? 'opacity-40 cursor-not-allowed glass-panel text-gray-400'
                : 'glass-panel text-[#6A1B9A] hover:bg-[#FF4D8D] hover:text-white'
            }`}
          >
            ← Prev
          </button>

          {/* Page Numbers */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`w-9 h-9 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                currentPage === page
                  ? 'bg-[#FF4D8D] text-white shadow-md scale-110'
                  : 'glass-panel text-[#222222]/70 hover:bg-pink-100/60'
              }`}
            >
              {page}
            </button>
          ))}

          {/* Next Button */}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              currentPage === totalPages
                ? 'opacity-40 cursor-not-allowed glass-panel text-gray-400'
                : 'glass-panel text-[#6A1B9A] hover:bg-[#FF4D8D] hover:text-white'
            }`}
          >
            Next →
          </button>
        </div>
      )}

      {/* Showing counter */}
      <div className="mt-4 text-xs font-mono text-[#6A1B9A]/70">
        Showing {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredReasons.length)} of {filteredReasons.length} reasons
      </div>
    </section>
  );
}

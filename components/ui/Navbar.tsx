'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { BiHeart } from '@/components/ui/Icons';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-4xl rounded-full px-6 py-3 transition-all duration-300 flex items-center justify-between ${
        scrolled
          ? 'glass-panel shadow-lg backdrop-blur-xl border border-white/60'
          : 'bg-transparent'
      }`}
    >
      <Link href="/" className="flex items-center gap-2 font-serif font-bold text-lg text-[#222222]">
        <BiHeart className="text-[#FF4D8D] text-xl animate-pulse" />
        <span className="bg-gradient-to-r from-[#222222] to-[#FF4D8D] bg-clip-text text-transparent">
          Our Love Story
        </span>
      </Link>

      <div className="flex items-center gap-3 text-xs font-mono font-medium text-[#6A1B9A]">
        <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#FF4D8D]/10 border border-[#FF4D8D]/20">
          Girlfriend Day Edition
        </span>
      </div>
    </motion.nav>
  );
}

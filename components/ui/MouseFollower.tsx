'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

export default function MouseFollower() {
  const reducedMotion = useReducedMotion();
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [particles, setParticles] = useState<HeartParticle[]>([]);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    let particleId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Throttle particle creation
      if (Math.random() > 0.6) {
        const newParticle: HeartParticle = {
          id: particleId++,
          x: e.clientX + (Math.random() * 20 - 10),
          y: e.clientY + (Math.random() * 20 - 10),
          size: Math.random() * 12 + 10,
          rotation: Math.random() * 60 - 30,
        };

        setParticles((prev) => [...prev.slice(-12), newParticle]);
      }
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, input, [data-interactive="true"]')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handlePointerOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handlePointerOver);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Main Cursor Glow */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#FF4D8D]/40 bg-[#FF7EB3]/20 blur-[2px] shadow-[0_0_15px_rgba(255,77,141,0.5)]"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: isHovered ? 1.8 : 1,
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.5 }}
      />

      {/* Heart Trail Particles */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0.9, scale: 1, x: particle.x, y: particle.y, rotate: particle.rotation }}
            animate={{ opacity: 0, y: particle.y - 40, scale: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="fixed top-0 left-0 text-[#FF4D8D] select-none"
            style={{ fontSize: `${particle.size}px` }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

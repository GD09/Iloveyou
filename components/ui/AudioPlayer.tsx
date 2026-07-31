'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { BiVolumeFull, BiVolumeMute, BiMusic } from '@/components/ui/Icons';

interface AudioPlayerProps {
  duckVolume?: boolean;
}

export default function AudioPlayer({ duckVolume = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (duckVolume) {
      audio.volume = isMuted ? 0 : 0.15;
    } else {
      audio.volume = isMuted ? 0 : 0.45;
    }
  }, [duckVolume, isMuted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {
        // Autoplay handled safely
      });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <audio
        ref={audioRef}
        loop
        src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-piano-112199.mp3"
        preload="auto"
      />
      
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={togglePlay}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full glass-panel shadow-lg backdrop-blur-xl text-[#FF4D8D] font-medium border border-[#FF7EB3]/30 hover:border-[#FF4D8D]/60 transition-all duration-300 cursor-pointer"
        title={isPlaying ? "Pause Romantic Music" : "Play Romantic Music"}
      >
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="text-lg"
        >
          <BiMusic />
        </motion.div>
        
        <span className="text-xs uppercase tracking-wider text-[#222222]">
          {isPlaying ? "Music On" : "Music Off"}
        </span>

        {isPlaying ? (
          <BiVolumeFull className="text-base text-[#FF4D8D]" />
        ) : (
          <BiVolumeMute className="text-base text-[#222222]/50" />
        )}
      </motion.button>
    </div>
  );
}

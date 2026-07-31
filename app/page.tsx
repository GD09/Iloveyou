'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import LockScreen from '@/components/sections/LockScreen';
import ProposalScreen from '@/components/sections/ProposalScreen';
import LoadingScreen from '@/components/sections/LoadingScreen';
import HeroSection from '@/components/sections/HeroSection';
import PhotoGallerySection from '@/components/sections/PhotoGallerySection';
import LoveCounterSection from '@/components/sections/LoveCounterSection';
import ReasonsSection from '@/components/sections/ReasonsSection';
import HeartGardenSection from '@/components/sections/HeartGardenSection';
import PromiseSection from '@/components/sections/PromiseSection';
import FinalLetterSection from '@/components/sections/FinalLetterSection';
import FinalSurpriseSection from '@/components/sections/FinalSurpriseSection';
import EndingSection from '@/components/sections/EndingSection';

import Navbar from '@/components/ui/Navbar';
import MouseFollower from '@/components/ui/MouseFollower';
import AudioPlayer from '@/components/ui/AudioPlayer';

export default function Home() {
  const [isLocked, setIsLocked] = useState(true);
  const [showProposal, setShowProposal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFinalLetterActive, setIsFinalLetterActive] = useState(false);

  const handleUnlock = () => {
    setIsLocked(false);
    setShowProposal(true);
  };

  const handleProposalAccept = () => {
    setShowProposal(false);
  };

  return (
    <main className="relative min-h-screen bg-[#FFF8FC] text-[#222222] overflow-x-hidden">
      {/* 1. Theme-Matching Secret Lock Screen */}
      <AnimatePresence mode="wait">
        {isLocked && (
          <LockScreen onUnlock={handleUnlock} />
        )}
      </AnimatePresence>

      {/* 2. Interactive Girlfriend Proposal Screen */}
      <AnimatePresence mode="wait">
        {!isLocked && showProposal && (
          <ProposalScreen onAccept={handleProposalAccept} />
        )}
      </AnimatePresence>

      {/* 3. Interactive Loading Screen */}
      <AnimatePresence mode="wait">
        {!isLocked && !showProposal && isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* 4. Full Love Story Website */}
      {!isLocked && !showProposal && !isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Custom Interactive Floating Mouse Trail */}
          <MouseFollower />

          {/* Ambient Romantic Background Music */}
          <AudioPlayer duckVolume={isFinalLetterActive} />

          {/* Top Glassmorphic Navigation Bar */}
          <Navbar />

          {/* Hero Section */}
          <HeroSection />

          {/* Dynamic Photo Gallery Section */}
          <PhotoGallerySection />

          {/* Real-time Love Counter */}
          <LoveCounterSection startDate="2024-02-14" />

          {/* 100 Reasons I Love You Cards */}
          <ReasonsSection />

          {/* Interactive Heart & Flower Garden */}
          <HeartGardenSection />

          {/* Notebook Paper Vows & Promises */}
          <PromiseSection />

          {/* Final Typewritten Letter */}
          <FinalLetterSection onLetterActive={setIsFinalLetterActive} />

          {/* Final Surprise "Don't Click" Button */}
          <FinalSurpriseSection />

          {/* Night Sky & Floating Lanterns Ending */}
          <EndingSection />
        </motion.div>
      )}
    </main>
  );
}

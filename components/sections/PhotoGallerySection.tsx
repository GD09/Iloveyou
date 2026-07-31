'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { galleryPhotos as defaultPhotos, GalleryPhoto } from '@/data/memories';
import { BiCamera, BiMapPin, BiX, BiHeart } from '@/components/ui/Icons';

export default function PhotoGallerySection() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(defaultPhotos);
  const [isVisible, setIsVisible] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          if (data.showGallery !== undefined) {
            setIsVisible(data.showGallery);
          }
          if (data.galleryPhotos && Array.isArray(data.galleryPhotos)) {
            setPhotos(data.galleryPhotos);
          }
        }
      })
      .catch(() => {});
  }, []);

  if (!isVisible) return null;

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
          <BiCamera /> Moments Frozen In Time
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-serif font-bold text-[#222222] mb-4"
        >
          Our Floating <span className="text-[#FF4D8D]">Polaroids</span>
        </motion.h2>

        <p className="text-sm sm:text-base text-[#222222]/70 max-w-xl mx-auto font-sans">
          Click any polaroid photo to open in full high resolution
        </p>
      </div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {photos.map((photo, index) => {
          const rotation = index % 2 === 0 ? (index % 3 === 0 ? -3 : 2) : (index % 3 === 0 ? 3 : -2);
          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
              style={{ rotate: `${rotation}deg` }}
              onClick={() => setSelectedPhoto(photo)}
              className="bg-white p-4 pb-6 rounded-xl shadow-xl border border-pink-100/60 cursor-pointer transition-all duration-300 group"
            >
              <div className="relative w-full h-64 sm:h-72 rounded-lg overflow-hidden mb-4 bg-pink-50">
                <Image
                  src={photo.url}
                  alt={photo.caption || photo.title || 'Polaroid Memory'}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-semibold flex items-center gap-1">
                    <BiHeart className="text-[#FF4D8D]" /> Click to view full image
                  </span>
                </div>
              </div>

              <div className="text-left px-1">
                <div className="flex items-center justify-between text-xs text-[#6A1B9A] font-mono mb-1">
                  <span>{photo.date}</span>
                  {photo.location && (
                    <span className="flex items-center gap-1">
                      <BiMapPin size={12} /> {photo.location}
                    </span>
                  )}
                </div>
                <h3 className="font-serif font-bold text-lg text-[#222222] group-hover:text-[#FF4D8D] transition-colors">
                  {photo.caption || photo.title}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Zoom Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black transition-colors"
              >
                <BiX size={24} />
              </button>

              <div className="relative w-full h-[60vh] sm:h-[70vh] rounded-2xl overflow-hidden mb-4">
                <Image
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption || selectedPhoto.title || 'Polaroid Memory'}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>

              <div className="text-left px-2">
                <div className="flex items-center justify-between text-xs text-[#6A1B9A] font-mono mb-1">
                  <span>{selectedPhoto.date}</span>
                  {selectedPhoto.location && (
                    <span className="flex items-center gap-1">
                      <BiMapPin size={14} /> {selectedPhoto.location}
                    </span>
                  )}
                </div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#222222]">
                  {selectedPhoto.caption || selectedPhoto.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

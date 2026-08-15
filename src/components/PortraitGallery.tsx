import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  '/images/gallery/gallery_studio_bw.jpg',
  '/images/gallery/gallery_office_bw_clean.jpg',
  '/images/gallery/gallery_illustration_bw.jpg',
];

export default function PortraitGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <div 
      className="w-full max-w-sm mx-auto flex flex-col gap-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-card-bg border border-border-color shadow-xl dark:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-shadow">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt="Raj Raut Gallery"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Indicators */}
      <div className="flex justify-center items-center gap-3">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className="relative h-1.5 rounded-full overflow-hidden transition-all duration-300"
            style={{ width: currentIndex === idx ? '32px' : '12px' }}
            aria-label={`Go to slide ${idx + 1}`}
          >
            <div className="absolute inset-0 bg-border-color"></div>
            {currentIndex === idx && (
              <motion.div
                layoutId="gallery-indicator"
                className="absolute inset-0 bg-text-main"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

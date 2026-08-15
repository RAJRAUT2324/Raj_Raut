import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const greetings = [
  "Hello","नमस्ते", "Bonjour", "Hola", "Ciao", "こんにちは", "안녕하세요", "Merhaba", "Привет"
];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [isWiping, setIsWiping] = useState(false);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const timer = setTimeout(() => {
        setIndex(index + 1);
      }, 250); // 250ms per word
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setIsWiping(true);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [index]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] text-white overflow-hidden"
      animate={{ y: isWiping ? "-100vh" : 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
      onAnimationComplete={() => {
        if (isWiping) onComplete();
      }}
    >
      {/* Curved bottom edge during exit */}
      {isWiping && (
        <motion.div 
          className="absolute w-[150%] h-[20vh] bg-[#050505] left-[-25%] bottom-0 rounded-[50%]"
          initial={{ y: "50%" }}
          animate={{ y: "100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          style={{ bottom: "-10vh" }}
        />
      )}

      <AnimatePresence mode="wait">
        {!isWiping && (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="text-4xl md:text-6xl font-display font-medium tracking-tight"
          >
            {greetings[index]}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

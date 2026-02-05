import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const letters = "LOADING".split("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="relative">
            {/* Background glow */}
            <div className="absolute inset-0 blur-3xl opacity-30">
              <div className="absolute inset-0 bg-gradient-gold-radial" />
            </div>
            
            {/* Loading text */}
            <div className="relative flex gap-3">
              {letters.map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: [0.3, 1, 0.3],
                    y: [0, -10, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    delay: index * 0.1,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-4xl md:text-6xl font-display font-light tracking-[0.5em] text-gold-champagne"
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            
            {/* Progress bar */}
            <motion.div
              className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-muted"
            >
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.3, ease: "easeInOut" }}
                className="h-full bg-gradient-gold"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;

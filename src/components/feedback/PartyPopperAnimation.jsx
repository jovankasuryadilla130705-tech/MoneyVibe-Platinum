import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PartyPopperAnimation({ show = false, onComplete }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.3, 1], opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        >
          {/* Backdrop blur layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          />

          {/* Confetti particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              animate={{
                opacity: 0,
                x: (Math.cos((i * 30 * Math.PI) / 180) * 120),
                y: (Math.sin((i * 30 * Math.PI) / 180) * 120),
                scale: 0.5,
              }}
              transition={{ duration: 1.5, delay: 0.2, ease: 'easeOut' }}
              className="absolute text-2xl"
              style={{
                color: ['#22d3ee', '#a78bfa', '#f472b6', '#34d399', '#fb923c'][i % 5],
              }}
            >
              ✦
            </motion.div>
          ))}

          {/* Main emoji */}
          <motion.span
            className="relative text-6xl z-10 drop-shadow-2xl"
            animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            🎉
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

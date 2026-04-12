import { motion } from 'framer-motion';

const POSITION_CLASSES = {
  'top-left': 'top-3 left-3',
  'top-right': 'top-3 right-3',
  'bottom-left': 'bottom-3 left-3',
  'bottom-right': 'bottom-3 right-3',
};

export default function FloatingSticker({ emoji = '✨', posisi = 'top-right' }) {
  const posClass = POSITION_CLASSES[posisi] ?? POSITION_CLASSES['top-right'];

  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className={`absolute ${posClass} text-2xl opacity-30 select-none pointer-events-none z-10`}
    >
      {emoji}
    </motion.div>
  );
}

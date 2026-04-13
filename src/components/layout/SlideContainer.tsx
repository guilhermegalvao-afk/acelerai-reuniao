import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';
import { useAppStore } from '@/store/useAppStore';
import type { SlideLayout, SlideBg } from '@/types';

interface SlideProps {
  index: number;
  children: ReactNode;
  layout?: SlideLayout;
  bg?: SlideBg;
  className?: string;
}

const bgClasses: Record<SlideBg, string> = {
  default: 'bg-default-grad',
  reveal: 'bg-reveal-grad',
  solution: 'bg-solution-grad',
  close: 'bg-close-grad',
};

const layoutClasses: Record<SlideLayout, string> = {
  center: 'flex items-center justify-center flex-col text-center overflow-y-auto p-6 lg:p-8',
  split: 'grid grid-cols-1 md:grid-cols-2 h-full',
  wide: 'flex flex-col overflow-y-auto p-6 lg:p-8',
  question: 'flex items-center justify-center flex-col p-6 overflow-y-auto',
};

const slideVariants = {
  initial: {
    opacity: 0,
    y: 12,
    scale: 0.985,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.985,
    transition: {
      duration: 0.35,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export function SlideContainer({ index, children, layout = 'center', bg = 'default', className = '' }: SlideProps) {
  const currentSlide = useAppStore(s => s.currentSlide);
  const isActive = currentSlide === index;

  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={`slide-${index}`}
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className={`
            absolute inset-0 pb-14
            ${layoutClasses[layout]}
            ${className}
          `}
        >
          {/* Background */}
          <div className={`absolute inset-0 z-0 overflow-hidden ${bgClasses[bg]}`} />

          {/* Content */}
          <div className="relative z-10 w-full h-full flex flex-col">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Slide({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative z-10 ${className}`}>
      {children}
    </div>
  );
}

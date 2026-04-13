import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

export function GlassCard({ children, className = '', glow = false }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className={`
        relative z-1
        bg-[rgba(12,14,22,.75)]
        border border-[rgba(255,255,255,.08)]
        rounded-[22px]
        backdrop-blur-[24px]
        p-10 md:p-12
        max-w-[720px] w-full
        shadow-[0_20px_56px_rgba(0,0,0,.45),0_0_0_1px_rgba(255,255,255,.04),inset_0_1px_0_rgba(255,255,255,.05)]
        ${glow ? 'glow-border' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

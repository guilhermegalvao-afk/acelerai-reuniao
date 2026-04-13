import { motion } from 'framer-motion';

interface Props {
  children: string;
  className?: string;
}

export function Tag({ children, className = '' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`
        inline-flex items-center gap-2
        font-display font-bold text-[10px] tracking-[.16em] uppercase
        text-pk
        before:content-[''] before:w-[5px] before:h-[5px] before:rounded-full
        before:bg-pk before:shadow-[0_0_10px_rgba(255,0,88,.7)]
        before:animate-blink
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

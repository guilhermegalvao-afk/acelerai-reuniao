import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';

type Variant = 'pk' | 'gr' | 'am' | 'bl';

interface Props {
  variant?: Variant;
  children: ReactNode;
  show?: boolean;
  source?: string;
  className?: string;
}

const variantStyles: Record<Variant, string> = {
  pk: 'bg-[rgba(255,0,88,.04)] border-l-pk text-[rgba(255,160,190,.9)]',
  gr: 'bg-[rgba(0,200,100,.03)] border-l-gr text-[rgba(120,230,165,.85)]',
  am: 'bg-[rgba(245,166,35,.03)] border-l-am text-[rgba(255,215,130,.85)]',
  bl: 'bg-[rgba(46,134,255,.03)] border-l-bl text-[rgba(120,180,255,.85)]',
};

export function InsightBox({ variant = 'pk', children, show = true, source, className = '' }: Props) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          className={`
            p-3 px-5 text-sm leading-relaxed
            border-l-[3px] rounded-r-xl
            ${variantStyles[variant]}
            ${className}
          `}
        >
          {children}
          {source && (
            <div className="mt-2 text-[10px] tracking-wider uppercase text-g3 font-display font-bold">
              {source}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

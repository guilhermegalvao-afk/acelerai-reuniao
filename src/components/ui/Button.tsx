import { motion } from 'framer-motion';
import type { ReactNode, MouseEventHandler } from 'react';

type Variant = 'primary' | 'secondary' | 'close' | 'ghost';

interface Props {
  children: ReactNode;
  variant?: Variant;
  onClick?: MouseEventHandler;
  disabled?: boolean;
  className?: string;
  pulse?: boolean;
}

const variants: Record<Variant, string> = {
  primary: `
    bg-gradient-to-br from-[#FF1060] via-pk to-[#CC0050]
    text-white border-none
    shadow-[0_4px_32px_rgba(255,0,88,.4),0_0_70px_rgba(255,0,88,.12),0_0_0_1px_rgba(255,0,88,.3)]
    hover:shadow-[0_8px_44px_rgba(255,0,88,.55),0_0_90px_rgba(255,0,88,.18)]
    text-shadow-[0_1px_3px_rgba(0,0,0,.3)]
  `,
  secondary: `
    bg-transparent text-pk
    border border-[rgba(255,0,88,.3)]
    hover:bg-[rgba(255,0,88,.07)] hover:border-pk
    hover:shadow-[0_0_28px_rgba(255,0,88,.14)]
  `,
  close: `
    bg-gradient-to-br from-[#00D070] via-gr to-[#00A050]
    text-white border-none
    shadow-[0_4px_32px_rgba(0,200,100,.35),0_0_70px_rgba(0,200,100,.1)]
    hover:shadow-[0_8px_44px_rgba(0,200,100,.45),0_0_90px_rgba(0,200,100,.14)]
    text-shadow-[0_1px_3px_rgba(0,0,0,.3)]
  `,
  ghost: `
    bg-[rgba(255,255,255,.05)] text-g2
    border border-s5
    hover:bg-[rgba(255,255,255,.08)] hover:text-g1
  `,
};

export function Button({ children, variant = 'primary', onClick, disabled, className = '', pulse }: Props) {
  return (
    <motion.button
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        font-display font-extrabold text-[15px] tracking-[.14em] uppercase
        py-4 px-12 cursor-pointer rounded-[14px]
        transition-all duration-250 ease-[cubic-bezier(.4,0,.2,1)]
        disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant]}
        ${pulse ? 'animate-ctaPulse' : ''}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}

import { motion } from 'framer-motion';

interface Props {
  label: string;
  icon?: string;
  selected?: boolean;
  onClick: () => void;
  className?: string;
}

export function OptionPill({ label, icon, selected = false, onClick, className = '' }: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`
        relative flex items-center gap-3
        px-5 py-3.5 min-w-[160px]
        rounded-[14px] cursor-pointer
        transition-all duration-300 ease-[cubic-bezier(.4,0,.2,1)]
        backdrop-blur-[8px]
        ${selected
          ? 'bg-[rgba(255,0,88,.1)] border-2 border-pk text-white shadow-[0_0_0_1px_rgba(255,0,88,.5),0_0_28px_rgba(255,0,88,.18),0_10px_32px_rgba(255,0,88,.12)]'
          : 'bg-[rgba(14,16,24,.8)] border border-s5 text-g2 hover:border-[rgba(255,0,88,.3)] hover:bg-[rgba(255,0,88,.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,.3)]'
        }
        ${className}
      `}
    >
      <span
        className={`
          w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px]
          transition-all duration-300
          ${selected
            ? 'border-pk bg-pk text-white shadow-[0_0_12px_rgba(255,0,88,.5)]'
            : 'border-s5 text-transparent'
          }
        `}
      >
        ✓
      </span>
      {icon && <span className="text-base">{icon}</span>}
      <span className="font-display font-bold text-sm tracking-wide uppercase">{label}</span>
    </motion.button>
  );
}

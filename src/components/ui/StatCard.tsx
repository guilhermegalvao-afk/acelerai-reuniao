import { motion } from 'framer-motion';

interface Props {
  icon: string;
  label: string;
  value: string;
  sub?: string;
  color?: string;
  delay?: number;
}

export function StatCard({ icon, label, value, sub, color = 'var(--color-pk)', delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.4, 0, 0.2, 1] }}
      className="
        bg-s1 border border-s5 rounded-xl p-3
        border-t-2 hover:translate-y-[-3px]
        transition-transform duration-300
      "
      style={{ borderTopColor: color }}
    >
      <div className="text-base mb-1">{icon}</div>
      <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase mb-0.5" style={{ color }}>
        {label}
      </div>
      <div className="font-display font-black text-[15px] text-white mb-0.5">{value}</div>
      {sub && <div className="font-body text-[10px] text-g3">{sub}</div>}
    </motion.div>
  );
}

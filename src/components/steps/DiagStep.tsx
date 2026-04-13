import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import type { AppState } from '@/types';

interface Option { label: string; value: string; icon?: string }

interface Props {
  tag: string;
  title: string;
  accent: string;
  subtitle?: string;
  stateKey: keyof AppState;
  options: Option[];
  multi?: boolean;
  nextStep: number;
  insight?: (value: unknown) => string | null;
}

export function DiagStep({ tag, title, accent, subtitle, stateKey, options, multi = false, nextStep, insight }: Props) {
  const value = useAppStore(s => s[stateKey]);
  const setField = useAppStore(s => s.setField);
  const toggleMulti = useAppStore(s => s.toggleMulti);
  const addXP = useAppStore(s => s.addXP);
  const go = useAppStore(s => s.goToSlide);

  const pick = (val: string) => {
    if (multi) (toggleMulti as (k: string, v: string) => void)(stateKey as string, val);
    else (setField as (k: string, v: unknown) => void)(stateKey as string, val);
    addXP(stateKey as string);
  };

  const isOn = (val: string) => multi ? Array.isArray(value) && (value as string[]).includes(val) : value === val;
  const hasVal = multi ? Array.isArray(value) && value.length > 0 : !!value;
  const insightText = insight ? insight(value) : null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> {tag}
      </div>

      <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] tracking-tight mb-2"
      >
        {title} <span className="text-pk">{accent}</span>
      </motion.h2>

      {subtitle && <p className="text-g2 text-sm mb-8">{subtitle}</p>}

      <div className="flex flex-wrap gap-2.5 mb-6">
        {options.map((o, i) => (
          <motion.button key={o.value}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.02 }}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => pick(o.value)}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-xl border cursor-pointer transition-all duration-200
              ${isOn(o.value)
                ? 'bg-[rgba(255,0,88,.12)] border-pk text-white shadow-[0_0_24px_rgba(255,0,88,.15)]'
                : 'bg-s1 border-s5 text-g2 hover:border-[rgba(255,0,88,.25)] hover:text-g1'}`}
          >
            <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center text-[9px] transition-all ${isOn(o.value) ? 'border-pk bg-pk text-white' : 'border-s5 text-transparent'}`}>✓</span>
            {o.icon && <span className="text-base">{o.icon}</span>}
            <span className="font-display font-bold text-[12px] tracking-[.06em] uppercase">{o.label}</span>
          </motion.button>
        ))}
      </div>

      {insightText && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="bg-[rgba(255,0,88,.04)] border-l-[3px] border-l-pk rounded-r-xl p-4 mb-8 text-sm leading-relaxed text-[rgba(255,160,190,.9)]"
          dangerouslySetInnerHTML={{ __html: insightText }}
        />
      )}

      {hasVal && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => go(nextStep)}
          className="font-display font-extrabold text-sm tracking-[.1em] uppercase text-white py-3.5 px-10 rounded-2xl border-none cursor-pointer"
          style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058)', boxShadow: '0 4px 24px rgba(255,0,88,.35)' }}
        >Próximo →</motion.button>
      )}
    </div>
  );
}

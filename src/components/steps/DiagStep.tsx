import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useAppStore } from '@/store/useAppStore';
import type { AppState } from '@/types';

interface Option { label: string; value: string; icon?: string }

interface Props {
  tag: string; title: string; accent: string; subtitle?: string;
  stateKey: keyof AppState; options: Option[];
  multi?: boolean; nextStep: number;
  insight?: (value: unknown) => ReactNode | null;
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
  const insightContent = insight ? insight(value) : null;

  return (
    <div className="p-6 sm:p-10 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-6 sm:p-10 shadow-lg"
      >
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> {tag}
        </p>

        <h2 className="font-display font-black text-[28px] sm:text-[36px] uppercase leading-[1.05] tracking-tight mb-2">
          {title} <span className="text-pk">{accent}</span>
        </h2>

        {subtitle && <p className="text-[14px] text-g2 mb-6">{subtitle}</p>}

        <div role={multi ? 'group' : 'radiogroup'} aria-label={`${title} ${accent}`}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6"
        >
          {options.map((o, i) => {
            const on = isOn(o.value);
            return (
              <motion.button key={o.value}
                role={multi ? 'checkbox' : 'radio'} aria-checked={on} aria-label={o.label}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.03 + i * 0.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => pick(o.value)}
                className={`flex items-center gap-3 w-full text-left px-4 py-3.5 rounded-xl border cursor-pointer transition-all duration-200
                  focus-visible:ring-2 focus-visible:ring-pk/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg
                  ${on ? 'bg-pk/10 border-pk/30 text-white' : 'bg-s2 border-s4 text-g2 hover:border-s5 hover:text-g1'}`}
              >
                <span className={`w-[18px] h-[18px] rounded-full border-2 shrink-0 flex items-center justify-center transition-all
                  ${on ? 'border-pk' : 'border-s5'}`}>
                  {on && <span className="w-2 h-2 rounded-full bg-pk" />}
                </span>
                {o.icon && <span className="text-lg shrink-0">{o.icon}</span>}
                <span className="text-[14px] font-medium">{o.label}</span>
              </motion.button>
            );
          })}
        </div>

        {insightContent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-pk/8 border border-pk/15 rounded-xl p-4 mb-6 text-[13px] leading-relaxed text-g1"
          >{insightContent}</motion.div>
        )}

        {hasVal && (
          <button onClick={() => go(nextStep)}
            className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
          >Continuar →</button>
        )}
      </motion.div>
    </div>
  );
}

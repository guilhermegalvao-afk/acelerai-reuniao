import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';
import { InsightBox } from '@/components/ui/InsightBox';
import type { AppState } from '@/types';

interface Option {
  label: string;
  value: string;
  icon?: string;
}

interface Props {
  tag: string;
  title: string;
  titleAccent: string;
  subtitle?: string;
  stateKey: keyof AppState;
  options: Option[];
  multi?: boolean;
  nextSlide: number;
  insight?: (value: string | string[] | null) => { show: boolean; variant?: 'pk' | 'gr' | 'am' | 'bl'; content: string } | null;
}

export function GenericDiagSlide({
  tag, title, titleAccent, subtitle, stateKey, options,
  multi = false, nextSlide, insight,
}: Props) {
  const value = useAppStore(s => s[stateKey]);
  const setField = useAppStore(s => s.setField);
  const toggleMulti = useAppStore(s => s.toggleMulti);
  const addXP = useAppStore(s => s.addXP);
  const goToSlide = useAppStore(s => s.goToSlide);

  const handleSelect = (val: string) => {
    if (multi) {
      (toggleMulti as (key: string, value: string) => void)(stateKey as string, val);
    } else {
      (setField as (key: string, value: unknown) => void)(stateKey as string, val);
    }
    addXP(stateKey as string);
  };

  const isSelected = (val: string) => {
    if (multi) return Array.isArray(value) && (value as string[]).includes(val);
    return value === val;
  };

  const hasValue = multi ? Array.isArray(value) && value.length > 0 : !!value;
  const insightData = insight ? insight(value as string | string[] | null) : null;

  return (
    <div className="relative flex flex-col h-full overflow-y-auto">
      <SlideBackground />
      <div className="relative z-10 flex-1 p-6 lg:p-10 max-w-[860px] mx-auto w-full">
        <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-3">
          <span className="w-[5px] h-[5px] rounded-full bg-pk shadow-[0_0_10px_rgba(255,0,88,.7)] animate-blink" />
          {tag}
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-black text-3xl md:text-4xl uppercase leading-[1.1] mb-2"
        >
          {title}
          <br />
          <span className="text-pk">{titleAccent}</span>
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-body text-sm text-g2 mb-6"
          >
            {subtitle}
          </motion.p>
        )}

        <div className="flex flex-wrap gap-2.5 mb-6">
          {options.map((opt, i) => (
            <motion.button
              key={opt.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.03 }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelect(opt.value)}
              className={`
                relative flex items-center gap-3
                px-5 py-3.5 min-w-[150px]
                rounded-[14px] cursor-pointer
                transition-all duration-300
                backdrop-blur-[8px] border
                ${isSelected(opt.value)
                  ? 'bg-[rgba(255,0,88,.12)] border-pk text-w shadow-[0_0_0_1px_rgba(255,0,88,.4),0_0_28px_rgba(255,0,88,.18),0_8px_32px_rgba(255,0,88,.1)]'
                  : 'bg-[rgba(14,16,24,.8)] border-s5 text-g2 hover:border-[rgba(255,0,88,.3)] hover:bg-[rgba(255,0,88,.04)]'
                }
              `}
            >
              <span className={`
                w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px]
                transition-all duration-300 flex-shrink-0
                ${isSelected(opt.value)
                  ? 'border-pk bg-pk text-w shadow-[0_0_12px_rgba(255,0,88,.5)]'
                  : 'border-s5 text-transparent'
                }
              `}>✓</span>
              {opt.icon && <span className="text-lg">{opt.icon}</span>}
              <span className="font-display font-bold text-[13px] tracking-[.06em] uppercase">{opt.label}</span>
            </motion.button>
          ))}
        </div>

        {insightData?.show && (
          <InsightBox variant={insightData.variant || 'pk'}>
            <span dangerouslySetInnerHTML={{ __html: insightData.content }} />
          </InsightBox>
        )}

        {hasValue && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => goToSlide(nextSlide)}
            className="mt-6 font-display font-extrabold text-[14px] tracking-[.12em] uppercase text-white py-3.5 px-10 rounded-[12px] border-none cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #FF1060, #FF0058, #CC0050)',
              boxShadow: '0 4px 28px rgba(255,0,88,.35), 0 0 60px rgba(255,0,88,.1)',
            }}
          >
            Próximo →
          </motion.button>
        )}
      </div>
    </div>
  );
}

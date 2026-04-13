import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Tag } from '@/components/ui/Tag';
import { OptionPill } from '@/components/ui/OptionPill';
import { InsightBox } from '@/components/ui/InsightBox';
import { Button } from '@/components/ui/Button';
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
    <div className="flex flex-col h-full overflow-y-auto p-6 lg:p-8">
      <div className="absolute inset-0 z-0 bg-default-grad" />
      <div className="relative z-10 max-w-[820px] mx-auto w-full">
        <Tag className="mb-3">{tag}</Tag>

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

        <div className="flex flex-wrap gap-2 mb-6">
          {options.map((opt, i) => (
            <motion.div
              key={opt.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.03 }}
            >
              <OptionPill
                icon={opt.icon}
                label={opt.label}
                selected={isSelected(opt.value)}
                onClick={() => handleSelect(opt.value)}
              />
            </motion.div>
          ))}
        </div>

        {insightData?.show && (
          <InsightBox variant={insightData.variant || 'pk'}>
            <span dangerouslySetInnerHTML={{ __html: insightData.content }} />
          </InsightBox>
        )}

        {hasValue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6"
          >
            <Button onClick={() => goToSlide(nextSlide)}>
              Próximo →
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

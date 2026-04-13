import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Tag } from '@/components/ui/Tag';
import { OptionPill } from '@/components/ui/OptionPill';
import { InsightBox } from '@/components/ui/InsightBox';
import { Button } from '@/components/ui/Button';
import { SUBSEG } from '@/data/phases';
import { getBenchmark } from '@/data/benchmarks';
import type { Segment } from '@/types';

const SEGMENTS: { label: string; icon: string; value: Segment }[] = [
  { label: 'Saúde', icon: '🏥', value: 'Saúde' },
  { label: 'Beleza', icon: '💅', value: 'Beleza' },
  { label: 'Fitness', icon: '💪', value: 'Fitness' },
  { label: 'Alimentação', icon: '🍕', value: 'Alimentação' },
  { label: 'Varejo', icon: '🛒', value: 'Varejo' },
  { label: 'Educação', icon: '📚', value: 'Educação' },
  { label: 'Imobiliário', icon: '🏠', value: 'Imobiliário' },
  { label: 'Automotivo', icon: '🚗', value: 'Automotivo' },
  { label: 'Financeiro', icon: '💰', value: 'Financeiro' },
  { label: 'Tech', icon: '💻', value: 'Tech' },
  { label: 'Franquias', icon: '🏪', value: 'Franquias' },
];

export function SegmentSlide() {
  const seg = useAppStore(s => s.seg);
  const subseg = useAppStore(s => s.subseg);
  const setSegment = useAppStore(s => s.setSegment);
  const setField = useAppStore(s => s.setField);
  const addXP = useAppStore(s => s.addXP);
  const goToSlide = useAppStore(s => s.goToSlide);

  const bench = seg ? getBenchmark(seg) : null;
  const subsegs = seg ? SUBSEG[seg] || [] : [];

  const handleSelectSegment = (segment: Segment) => {
    setSegment(segment);
    addXP('seg');
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 lg:p-8">
      <div className="absolute inset-0 z-0 bg-default-grad" />
      <div className="relative z-10 max-w-[820px] mx-auto w-full">
        <Tag className="mb-3">Fase 1 · Diagnóstico · Segmento</Tag>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-black text-3xl md:text-4xl uppercase leading-[1.1] mb-2"
        >
          Qual o seu
          <br />
          <span className="text-pk">segmento?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-body text-sm text-g2 mb-6"
        >
          Cada resposta desbloqueia dados do seu mercado.
        </motion.p>

        {/* Segment grid */}
        <div className="flex flex-wrap gap-2 mb-4">
          {SEGMENTS.map((s, i) => (
            <motion.div
              key={s.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.03 }}
            >
              <OptionPill
                icon={s.icon}
                label={s.label}
                selected={seg === s.value}
                onClick={() => handleSelectSegment(s.value)}
                className="min-w-[140px]"
              />
            </motion.div>
          ))}
        </div>

        {/* Sub-segments */}
        {subsegs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.35 }}
            className="mb-4"
          >
            <div className="font-display font-bold text-[10px] tracking-[.12em] uppercase text-g3 mb-2">
              Especialidade
            </div>
            <div className="flex flex-wrap gap-2">
              {subsegs.map(sub => (
                <OptionPill
                  key={sub}
                  label={sub}
                  selected={subseg === sub}
                  onClick={() => setField('subseg', sub)}
                  className="min-w-0 py-2 px-3"
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Insight box */}
        <InsightBox variant="pk" show={!!bench} source={bench?.src}>
          <strong className="text-white">{seg}.</strong>{' '}
          {bench?.story_seg}
          <br />
          <span className="text-pk font-bold mt-1.5 inline-block">
            CPL médio: R${bench?.cpl} · Conversão: {bench?.conv}% · ROAS com artista: {bench?.roas}x
          </span>
        </InsightBox>

        {seg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6"
          >
            <Button onClick={() => goToSlide(4)}>
              Próximo →
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

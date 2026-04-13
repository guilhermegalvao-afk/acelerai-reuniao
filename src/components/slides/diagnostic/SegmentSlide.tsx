import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';
import { InsightBox } from '@/components/ui/InsightBox';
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

  return (
    <div className="relative flex flex-col h-full overflow-y-auto">
      <SlideBackground />

      <div className="relative z-10 flex-1 p-6 lg:p-10 max-w-[860px] mx-auto w-full">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-3"
        >
          <span className="w-[5px] h-[5px] rounded-full bg-pk shadow-[0_0_10px_rgba(255,0,88,.7)] animate-blink" />
          Fase 1 · Diagnóstico · Segmento
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="font-display font-black text-4xl md:text-5xl uppercase leading-[1.05] mb-2 tracking-tight"
        >
          Qual o seu
          <br />
          <span className="text-pk">segmento?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="font-body text-[14px] text-g2 leading-[1.6] mb-7"
        >
          Cada resposta desbloqueia dados do seu mercado.
        </motion.p>

        {/* Segment grid */}
        <div className="flex flex-wrap gap-2.5 mb-6">
          {SEGMENTS.map((s, i) => (
            <motion.button
              key={s.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.025 }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setSegment(s.value); addXP('seg'); }}
              className={`
                relative flex items-center gap-3
                px-5 py-3.5 min-w-[150px]
                rounded-[14px] cursor-pointer
                transition-all duration-300
                backdrop-blur-[8px] border
                ${seg === s.value
                  ? 'bg-[rgba(255,0,88,.12)] border-pk text-w shadow-[0_0_0_1px_rgba(255,0,88,.4),0_0_28px_rgba(255,0,88,.18),0_8px_32px_rgba(255,0,88,.1)]'
                  : 'bg-[rgba(14,16,24,.8)] border-s5 text-g2 hover:border-[rgba(255,0,88,.3)] hover:bg-[rgba(255,0,88,.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,.3)]'
                }
              `}
            >
              <span className={`
                w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px]
                transition-all duration-300 flex-shrink-0
                ${seg === s.value
                  ? 'border-pk bg-pk text-w shadow-[0_0_12px_rgba(255,0,88,.5)]'
                  : 'border-s5 text-transparent'
                }
              `}>✓</span>
              <span className="text-lg">{s.icon}</span>
              <span className="font-display font-bold text-[13px] tracking-[.06em] uppercase">{s.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Sub-segments */}
        {subsegs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.35 }}
            className="mb-6"
          >
            <div className="font-display font-bold text-[10px] tracking-[.12em] uppercase text-g3 mb-3">
              Especialidade
            </div>
            <div className="flex flex-wrap gap-2">
              {subsegs.map(sub => (
                <motion.button
                  key={sub}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setField('subseg', sub)}
                  className={`
                    px-4 py-2.5 rounded-[12px] cursor-pointer border
                    font-display font-bold text-[12px] tracking-[.06em] uppercase
                    transition-all duration-300
                    ${subseg === sub
                      ? 'bg-[rgba(255,0,88,.1)] border-pk text-pk shadow-[0_0_20px_rgba(255,0,88,.15)]'
                      : 'bg-[rgba(14,16,24,.6)] border-s5 text-g2 hover:border-[rgba(255,0,88,.25)]'
                    }
                  `}
                >
                  {sub}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Insight */}
        {bench && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <InsightBox variant="pk" source={bench.src}>
              <strong className="text-w">{seg}.</strong>{' '}
              {bench.story_seg}
              <br />
              <span className="text-pk font-bold mt-1.5 inline-block">
                CPL médio: R${bench.cpl} · Conversão: {bench.conv}% · ROAS com artista: {bench.roas}x
              </span>
            </InsightBox>
          </motion.div>
        )}

        {/* CTA */}
        {seg && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => goToSlide(4)}
            className="
              font-display font-extrabold text-[14px] tracking-[.12em] uppercase
              text-white py-3.5 px-10 rounded-[12px] border-none cursor-pointer
            "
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

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SUBSEG } from '@/data/phases';
import { getBenchmark } from '@/data/benchmarks';
import type { Segment } from '@/types';

const SEGMENTS: { l: string; i: string; v: Segment }[] = [
  { l: 'Saúde', i: '🏥', v: 'Saúde' }, { l: 'Beleza', i: '💅', v: 'Beleza' },
  { l: 'Fitness', i: '💪', v: 'Fitness' }, { l: 'Alimentação', i: '🍕', v: 'Alimentação' },
  { l: 'Varejo', i: '🛒', v: 'Varejo' }, { l: 'Educação', i: '📚', v: 'Educação' },
  { l: 'Imobiliário', i: '🏠', v: 'Imobiliário' }, { l: 'Automotivo', i: '🚗', v: 'Automotivo' },
  { l: 'Financeiro', i: '💰', v: 'Financeiro' }, { l: 'Tech', i: '💻', v: 'Tech' },
  { l: 'Franquias', i: '🏪', v: 'Franquias' },
];

export function SegmentStep() {
  const seg = useAppStore(s => s.seg);
  const subseg = useAppStore(s => s.subseg);
  const setSeg = useAppStore(s => s.setSegment);
  const setField = useAppStore(s => s.setField);
  const addXP = useAppStore(s => s.addXP);
  const go = useAppStore(s => s.goToSlide);
  const bench = seg ? getBenchmark(seg) : null;
  const subs = seg ? SUBSEG[seg] || [] : [];

  return (
    <div className="w-full max-w-2xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Diagnóstico · Segmento
      </p>

      <h2 className="font-display font-black text-[28px] sm:text-[36px] md:text-[42px] uppercase leading-[1.1] tracking-tight mb-2">
        Qual o seu <span className="text-pk">segmento?</span>
      </h2>
      <p className="text-[14px] text-g2 mb-8">Cada resposta desbloqueia dados exclusivos do seu mercado.</p>

      {/* Grid of segments */}
      <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
        {SEGMENTS.map((s, idx) => {
          const on = seg === s.v;
          return (
            <motion.button key={s.v}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.03 + idx * 0.02 }}
              onClick={() => { setSeg(s.v); addXP('seg'); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-left cursor-pointer transition-all duration-200
                ${on ? 'bg-pk/8 border-pk/40 text-white' : 'bg-s1 border-s3 text-g2 hover:border-s5 hover:bg-s2'}`}
            >
              <span className={`w-[18px] h-[18px] rounded-full border-2 shrink-0 flex items-center justify-center transition-all
                ${on ? 'border-pk' : 'border-s5'}`}>
                {on && <span className="w-2 h-2 rounded-full bg-pk" />}
              </span>
              <span className="text-base">{s.i}</span>
              <span className="text-[13px] font-medium">{s.l}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Sub-segments */}
      {subs.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
          <p className="text-[11px] font-medium text-g3 uppercase tracking-wide mb-2.5">Especialidade</p>
          <div className="flex flex-wrap gap-1.5">
            {subs.map(sub => (
              <button key={sub} onClick={() => setField('subseg', sub)}
                className={`px-3 py-1.5 rounded-lg border text-[12px] font-medium cursor-pointer transition-all
                  ${subseg === sub ? 'bg-pk/8 border-pk/40 text-pk' : 'bg-s1 border-s3 text-g3 hover:border-s5'}`}
              >{sub}</button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Insight */}
      {bench && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-pk/10 border-l-2 border-l-pk rounded-r-lg px-4 py-3 mb-8 text-[13px] leading-relaxed text-g1"
        >
          <strong className="text-white">{seg}.</strong> {bench.story_seg}
          <div className="mt-2 text-pk font-semibold text-[12px]">CPL: R${bench.cpl} · Conv: {bench.conv}% · ROAS: {bench.roas}x</div>
          <div className="mt-1 text-[10px] text-g3">{bench.src}</div>
        </motion.div>
      )}

      {seg && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} onClick={() => go(4)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 px-8 py-3 rounded-xl cursor-pointer transition-all duration-200"
        >Continuar →</motion.button>
      )}
    </div>
  );
}

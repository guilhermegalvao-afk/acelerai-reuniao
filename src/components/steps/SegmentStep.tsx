import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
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
    <div className="max-w-3xl mx-auto px-6 py-10">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" />
        Diagnóstico · Segmento
      </motion.div>

      <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] tracking-tight mb-2"
      >
        Qual o seu <span className="text-pk">segmento?</span>
      </motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="text-g2 text-sm mb-8"
      >
        Cada resposta desbloqueia dados exclusivos do seu mercado.
      </motion.p>

      {/* Segment pills */}
      <div className="flex flex-wrap gap-2.5 mb-6">
        {SEGMENTS.map((s, i) => (
          <motion.button key={s.value}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.02 }}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => { setSeg(s.value); addXP('seg'); }}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-xl border cursor-pointer transition-all duration-200
              ${seg === s.value
                ? 'bg-[rgba(255,0,88,.12)] border-pk text-white shadow-[0_0_24px_rgba(255,0,88,.15)]'
                : 'bg-s1 border-s5 text-g2 hover:border-[rgba(255,0,88,.25)] hover:text-g1'}`}
          >
            <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center text-[9px] transition-all ${seg === s.value ? 'border-pk bg-pk text-white' : 'border-s5 text-transparent'}`}>✓</span>
            <span className="text-base">{s.icon}</span>
            <span className="font-display font-bold text-[12px] tracking-[.06em] uppercase">{s.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Sub-segments */}
      {subs.length > 0 && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-6">
          <div className="font-display font-bold text-[10px] tracking-[.12em] uppercase text-g3 mb-3">Especialidade</div>
          <div className="flex flex-wrap gap-2">
            {subs.map(sub => (
              <button key={sub} onClick={() => setField('subseg', sub)}
                className={`px-4 py-2 rounded-xl border font-display font-bold text-[11px] tracking-wide uppercase cursor-pointer transition-all
                  ${subseg === sub ? 'bg-[rgba(255,0,88,.1)] border-pk text-pk' : 'bg-s1 border-s5 text-g3 hover:border-[rgba(255,0,88,.2)]'}`}
              >{sub}</button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Insight */}
      {bench && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-[rgba(255,0,88,.04)] border-l-[3px] border-l-pk rounded-r-xl p-4 mb-8 text-sm leading-relaxed text-[rgba(255,160,190,.9)]"
        >
          <strong className="text-white">{seg}.</strong> {bench.story_seg}
          <div className="mt-2 text-pk font-bold">CPL: R${bench.cpl} · Conv: {bench.conv}% · ROAS: {bench.roas}x</div>
          <div className="mt-1 text-[10px] tracking-wider uppercase text-g3 font-display font-bold">{bench.src}</div>
        </motion.div>
      )}

      {seg && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => go(4)}
          className="font-display font-extrabold text-sm tracking-[.1em] uppercase text-white py-3.5 px-10 rounded-2xl border-none cursor-pointer"
          style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058)', boxShadow: '0 4px 24px rgba(255,0,88,.35)' }}
        >Próximo →</motion.button>
      )}
    </div>
  );
}

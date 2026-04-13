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
    <div className="p-6 sm:p-10 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-6 sm:p-10 shadow-lg"
      >
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Diagnóstico · Segmento
        </p>

        <h2 className="font-display font-black text-[28px] sm:text-[36px] uppercase leading-[1.05] tracking-tight mb-2">
          Qual o seu <span className="text-pk">segmento?</span>
        </h2>
        <p className="text-[14px] text-g2 mb-6">Cada resposta desbloqueia dados exclusivos do seu mercado.</p>

        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-3 gap-2 mb-6">
          {SEGMENTS.map((s, idx) => {
            const on = seg === s.v;
            return (
              <button key={s.v} onClick={() => { setSeg(s.v); addXP('seg'); }}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left cursor-pointer transition-all duration-200
                  ${on ? 'bg-pk/10 border-pk/30 text-white' : 'bg-s2 border-s4 text-g2 hover:border-s5 hover:text-g1'}`}
              >
                <span className={`w-[18px] h-[18px] rounded-full border-2 shrink-0 flex items-center justify-center
                  ${on ? 'border-pk' : 'border-s5'}`}>
                  {on && <span className="w-2 h-2 rounded-full bg-pk" />}
                </span>
                <span className="text-lg">{s.i}</span>
                <span className="text-[13px] font-medium">{s.l}</span>
              </button>
            );
          })}
        </div>

        {subs.length > 0 && (
          <div className="mb-6">
            <p className="text-[11px] font-medium text-g3 uppercase tracking-wide mb-2">Especialidade</p>
            <div className="flex flex-wrap gap-1.5">
              {subs.map(sub => (
                <button key={sub} onClick={() => setField('subseg', sub)}
                  className={`px-3.5 py-2 rounded-lg border text-[12px] font-medium cursor-pointer transition-all
                    ${subseg === sub ? 'bg-pk/10 border-pk/30 text-pk' : 'bg-s2 border-s4 text-g3 hover:border-s5'}`}
                >{sub}</button>
              ))}
            </div>
          </div>
        )}

        {bench && (
          <div className="bg-pk/8 border border-pk/15 rounded-xl p-4 mb-6 text-[13px] leading-relaxed text-g1">
            <strong className="text-white">{seg}.</strong> {bench.story_seg}
            <div className="mt-2 text-pk font-semibold text-[12px]">CPL: R${bench.cpl} · Conv: {bench.conv}% · ROAS: {bench.roas}x</div>
            <div className="mt-1 text-[10px] text-g3">{bench.src}</div>
          </div>
        )}

        {seg && (
          <button onClick={() => go(4)}
            className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
          >Continuar →</button>
        )}
      </motion.div>
    </div>
  );
}

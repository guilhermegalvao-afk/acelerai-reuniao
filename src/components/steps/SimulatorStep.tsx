import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { runSimulation } from '@/lib/calculators';
import { formatCurrency, formatNumber } from '@/lib/formatters';

export function SimulatorStep() {
  const state = useAppStore();
  const { mid, leads, conv, tick, idks, goToSlide: go, setField, toggleIdk, addXP } = state;
  const sim = runSimulation(state);

  const set = (key: 'mid' | 'leads' | 'conv' | 'tick', v: number) => {
    setField(key, key === 'conv' ? v / 100 : v); addXP(key);
  };

  const sliders = [
    { key: 'mid' as const, label: 'Investimento em mídia/mês', min: 0, max: 500000, step: 1000, val: mid, fmt: formatCurrency },
    { key: 'leads' as const, label: 'Leads/mês', min: 0, max: 10000, step: 50, val: leads, fmt: formatNumber },
    { key: 'conv' as const, label: 'Taxa de conversão', min: 0.5, max: 30, step: 0.5, val: conv * 100, fmt: (v: number) => v.toFixed(1) + '%' },
    { key: 'tick' as const, label: 'Ticket médio', min: 50, max: 100000, step: 100, val: tick, fmt: formatCurrency },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Diagnóstico · Simulador
      </p>

      <h2 className="font-display font-black text-[28px] sm:text-[36px] md:text-[42px] uppercase leading-[1.1] tracking-tight mb-2">
        Seus números <span className="text-pk">hoje.</span>
      </h2>
      <p className="text-[14px] text-g2 mb-8">Ajuste os valores ou marque "Não sei".</p>

      <div className="grid gap-5 mb-8">
        {sliders.map((s, i) => (
          <motion.div key={s.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.03 + i * 0.04 }}
            className="bg-s1 border border-s3 rounded-xl p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <label className="text-[12px] font-medium text-g3 uppercase tracking-wide">{s.label}</label>
              <div className="flex items-center gap-2.5">
                <span className="text-[16px] font-bold text-pk font-display tabular-nums">
                  {idks[s.key] ? '—' : s.fmt(s.val)}
                </span>
                <button onClick={() => toggleIdk(s.key)}
                  className={`text-[10px] font-medium px-2.5 py-1 rounded-md cursor-pointer border transition-all
                    ${idks[s.key] ? 'bg-pk/10 text-pk border-pk/30' : 'bg-s2 text-g3 border-s4 hover:border-s5'}`}
                >{idks[s.key] ? '✓ N/S' : 'Não sei'}</button>
              </div>
            </div>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.val}
              disabled={idks[s.key]} onChange={e => set(s.key, Number(e.target.value))} className="w-full" />
          </motion.div>
        ))}
      </div>

      {/* Results */}
      <div className="grid grid-cols-3 gap-2.5 mb-8">
        {[
          { lbl: 'Receita atual', val: formatCurrency(sim.baseRev), cls: 'text-g1' },
          { lbl: 'Com artista', val: formatCurrency(sim.afterRev), cls: 'text-gr' },
          { lbl: 'Incremental', val: formatCurrency(sim.gain), cls: 'text-pk' },
        ].map((r, i) => (
          <div key={i} className={`bg-s1 border rounded-xl p-4 text-center ${i === 2 ? 'border-pk/20 bg-pk/5' : 'border-s3'}`}>
            <div className="text-[10px] font-medium text-g3 uppercase tracking-wide mb-1">{r.lbl}</div>
            <div className={`text-[18px] font-bold font-display ${r.cls}`}>{r.val}</div>
          </div>
        ))}
      </div>

      {sim.myRoas > 0 && !idks.leads && !idks.conv && !idks.tick && (
        <div className={`border-l-2 rounded-r-lg px-4 py-3 mb-8 text-[13px] text-g2 ${
          sim.myRoas >= sim.benchRoas ? 'bg-gr/5 border-l-gr' : sim.myRoas >= sim.benchRoas * 0.7 ? 'bg-am/5 border-l-am' : 'bg-pk/5 border-l-pk'
        }`}>
          ROAS estimado: <strong className="text-white">{sim.myRoas.toFixed(1)}x</strong> · Benchmark: <strong className="text-white">{sim.benchRoas}x</strong>
        </div>
      )}

      <button onClick={() => go(8)}
        className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 px-8 py-3 rounded-xl cursor-pointer transition-all duration-200"
      >Continuar →</button>
    </div>
  );
}

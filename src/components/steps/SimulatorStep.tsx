import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { runSimulation } from '@/lib/calculators';
import { formatCurrency, formatNumber } from '@/lib/formatters';

export function SimulatorStep() {
  const state = useAppStore();
  const { mid, leads, conv, tick, idks, goToSlide: go, setField, toggleIdk, addXP } = state;
  const sim = runSimulation(state);

  const set = (key: 'mid' | 'leads' | 'conv' | 'tick', v: number) => {
    setField(key, key === 'conv' ? v / 100 : v);
    addXP(key);
  };

  const sliders = [
    { key: 'mid' as const, label: 'Investimento em mídia/mês', min: 0, max: 500000, step: 1000, val: mid, fmt: formatCurrency },
    { key: 'leads' as const, label: 'Leads/mês', min: 0, max: 10000, step: 50, val: leads, fmt: formatNumber },
    { key: 'conv' as const, label: 'Taxa de conversão', min: 0.5, max: 30, step: 0.5, val: conv * 100, fmt: (v: number) => v.toFixed(1) + '%' },
    { key: 'tick' as const, label: 'Ticket médio', min: 50, max: 100000, step: 100, val: tick, fmt: formatCurrency },
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Diagnóstico · Simulador
      </div>

      <h2 className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] tracking-tight mb-2">
        Seus números <span className="text-pk">hoje.</span>
      </h2>
      <p className="text-g2 text-sm mb-8">Ajuste os valores ou marque "Não sei".</p>

      <div className="grid gap-6 mb-8">
        {sliders.map((s, i) => (
          <motion.div key={s.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.06 }}>
            <div className="flex items-center justify-between mb-2.5">
              <label className="font-display font-bold text-[11px] tracking-[.08em] uppercase text-g3">{s.label}</label>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-lg text-pk">{idks[s.key] ? '—' : s.fmt(s.val)}</span>
                <button onClick={() => toggleIdk(s.key)}
                  className={`font-display font-bold text-[9px] tracking-wide uppercase px-2.5 py-1 rounded-lg cursor-pointer transition-all border
                    ${idks[s.key] ? 'bg-[rgba(255,0,88,.1)] text-pk border-pk' : 'bg-s1 text-g3 border-s5 hover:border-[rgba(255,0,88,.2)]'}`}
                >{idks[s.key] ? '✓ N/S' : 'Não sei'}</button>
              </div>
            </div>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.val} disabled={idks[s.key]}
              onChange={e => set(s.key, Number(e.target.value))} className="w-full" />
          </motion.div>
        ))}
      </div>

      {/* Results */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { lbl: 'Receita atual', val: formatCurrency(sim.baseRev), color: 'text-g1' },
          { lbl: 'Com artista', val: formatCurrency(sim.afterRev), color: 'text-gr' },
          { lbl: 'Incremental', val: formatCurrency(sim.gain), color: 'text-pk' },
        ].map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.08 }}
            className={`bg-s1 border border-s5 rounded-2xl p-4 text-center ${i === 2 ? 'bg-[rgba(255,0,88,.06)] border-[rgba(255,0,88,.2)]' : ''}`}
          >
            <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase text-g3 mb-1">{r.lbl}</div>
            <div className={`font-display font-black text-xl ${r.color}`}>{r.val}</div>
          </motion.div>
        ))}
      </div>

      {sim.myRoas > 0 && !idks.leads && !idks.conv && !idks.tick && (
        <div className={`border-l-[3px] rounded-r-xl p-4 mb-8 text-sm leading-relaxed ${
          sim.myRoas >= sim.benchRoas ? 'bg-[rgba(0,200,100,.04)] border-l-gr text-[rgba(120,230,165,.85)]'
          : sim.myRoas >= sim.benchRoas * 0.7 ? 'bg-[rgba(245,166,35,.04)] border-l-am text-[rgba(255,215,130,.85)]'
          : 'bg-[rgba(255,0,88,.04)] border-l-pk text-[rgba(255,160,190,.9)]'
        }`}>
          Seu ROAS estimado: <strong>{sim.myRoas.toFixed(1)}x</strong>. Benchmark com artista: <strong>{sim.benchRoas}x</strong>.
        </div>
      )}

      <button onClick={() => go(8)}
        className="font-display font-extrabold text-sm tracking-[.1em] uppercase text-white py-3.5 px-10 rounded-2xl border-none cursor-pointer"
        style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058)', boxShadow: '0 4px 24px rgba(255,0,88,.35)' }}
      >Próximo →</button>
    </div>
  );
}

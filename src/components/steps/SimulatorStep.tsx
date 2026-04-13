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
    <div className="p-6 sm:p-10 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-6 sm:p-10 shadow-lg"
      >
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Diagnóstico · Simulador
        </p>
        <h2 className="font-display font-black text-[28px] sm:text-[36px] uppercase leading-[1.05] tracking-tight mb-2">
          Seus números <span className="text-pk">hoje.</span>
        </h2>
        <p className="text-[14px] text-g2 mb-6">Ajuste os valores ou marque "Não sei".</p>

        <div className="grid gap-4 mb-6">
          {sliders.map((s, i) => (
            <div key={s.key} className="bg-s2 border border-s4 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <label className="text-[12px] font-medium text-g3 uppercase tracking-wide">{s.label}</label>
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-bold text-pk font-display tabular-nums">{idks[s.key] ? '—' : s.fmt(s.val)}</span>
                  <button onClick={() => toggleIdk(s.key)}
                    className={`text-[10px] font-medium px-2.5 py-1 rounded-md cursor-pointer border transition-all
                      ${idks[s.key] ? 'bg-pk/10 text-pk border-pk/30' : 'bg-s3 text-g3 border-s5 hover:border-s6'}`}
                  >{idks[s.key] ? '✓ N/S' : 'Não sei'}</button>
                </div>
              </div>
              <input type="range" min={s.min} max={s.max} step={s.step} value={s.val}
                disabled={idks[s.key]} onChange={e => set(s.key, Number(e.target.value))} className="w-full" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 mb-6">
          {[
            { lbl: 'Receita atual', val: formatCurrency(sim.baseRev), cls: 'text-g1', bg: '' },
            { lbl: 'Com artista', val: formatCurrency(sim.afterRev), cls: 'text-gr', bg: '' },
            { lbl: 'Incremental', val: formatCurrency(sim.gain), cls: 'text-pk', bg: 'bg-pk/5 border-pk/15' },
          ].map((r, i) => (
            <div key={i} className={`border rounded-xl p-4 text-center ${r.bg || 'bg-s2 border-s4'}`}>
              <div className="text-[10px] font-medium text-g3 uppercase tracking-wide mb-1">{r.lbl}</div>
              <div className={`text-[18px] font-bold font-display ${r.cls}`}>{r.val}</div>
            </div>
          ))}
        </div>

        {sim.myRoas > 0 && !idks.leads && !idks.conv && !idks.tick && (
          <div className={`border rounded-xl p-4 mb-6 text-[13px] text-g1 ${
            sim.myRoas >= sim.benchRoas ? 'bg-gr/8 border-gr/15' : sim.myRoas >= sim.benchRoas * 0.7 ? 'bg-am/8 border-am/15' : 'bg-pk/8 border-pk/15'
          }`}>
            ROAS estimado: <strong className="text-white">{sim.myRoas.toFixed(1)}x</strong> · Benchmark: <strong className="text-white">{sim.benchRoas}x</strong>
          </div>
        )}

        <button onClick={() => go(8)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
        >Continuar →</button>
      </motion.div>
    </div>
  );
}

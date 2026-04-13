import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { InsightBox } from '@/components/ui/InsightBox';
import { runSimulation } from '@/lib/calculators';
import { formatCurrency, formatNumber } from '@/lib/formatters';
import { getBenchmark } from '@/data/benchmarks';

export function SimulatorSlide() {
  const state = useAppStore();
  const { mid, leads, conv, tick, idks, seg, goToSlide, setField, toggleIdk, addXP } = state;

  const sim = runSimulation(state);
  const bench = getBenchmark(seg);

  const handleSliderChange = (key: 'mid' | 'leads' | 'conv' | 'tick', value: number) => {
    if (key === 'conv') {
      setField('conv', value / 100);
    } else {
      setField(key, value);
    }
    addXP(key);
  };

  const sliders = [
    { key: 'mid' as const, label: 'Investimento em mídia / mês', min: 0, max: 500000, step: 1000, value: mid, format: formatCurrency, unit: '' },
    { key: 'leads' as const, label: 'Leads / mês', min: 0, max: 10000, step: 50, value: leads, format: formatNumber, unit: '' },
    { key: 'conv' as const, label: 'Taxa de conversão', min: 0.5, max: 30, step: 0.5, value: conv * 100, format: (v: number) => v.toFixed(1) + '%', unit: '' },
    { key: 'tick' as const, label: 'Ticket médio', min: 50, max: 100000, step: 100, value: tick, format: formatCurrency, unit: '' },
  ];

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 lg:p-8">
      <div className="absolute inset-0 z-0 bg-default-grad" />
      <div className="relative z-10 max-w-[820px] mx-auto w-full">
        <Tag className="mb-3">Fase 1 · Diagnóstico · Simulador</Tag>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-black text-3xl md:text-4xl uppercase leading-[1.1] mb-2"
        >
          Seus números
          <br />
          <span className="text-pk">hoje.</span>
        </motion.h2>

        <div className="grid gap-5 mb-6">
          {sliders.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <div className="flex items-center justify-between mb-2">
                <label className="font-display font-bold text-[11px] tracking-[.1em] uppercase text-g3">
                  {s.label}
                </label>
                <div className="flex items-center gap-2">
                  <span className="font-display font-black text-lg text-pk">
                    {idks[s.key] ? '—' : s.format(s.value)}
                  </span>
                  <button
                    onClick={() => toggleIdk(s.key)}
                    className={`
                      font-display font-bold text-[9px] tracking-wide uppercase
                      px-2 py-0.5 rounded-md cursor-pointer
                      transition-all duration-200
                      ${idks[s.key]
                        ? 'bg-[rgba(255,0,88,.12)] text-pk border border-pk'
                        : 'bg-[rgba(255,255,255,.04)] text-g3 border border-s5 hover:border-[rgba(255,0,88,.3)]'
                      }
                    `}
                  >
                    {idks[s.key] ? '✓ N/S' : 'Não sei'}
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={s.value}
                disabled={idks[s.key]}
                onChange={e => handleSliderChange(s.key, Number(e.target.value))}
                className="
                  w-full h-1.5 rounded-full appearance-none cursor-pointer
                  bg-s3 disabled:opacity-30
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-pk
                  [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(255,0,88,.5)]
                  [&::-webkit-slider-thumb]:cursor-pointer
                "
              />
            </motion.div>
          ))}
        </div>

        {/* Simulation result */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          <div className="bg-s1 border border-s5 rounded-2xl p-4 text-center">
            <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase text-g3 mb-1">Receita atual</div>
            <div className="font-display font-black text-xl text-g1">{formatCurrency(sim.baseRev)}</div>
          </div>
          <div className="bg-s1 border border-s5 rounded-2xl p-4 text-center">
            <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase text-gr mb-1">Com artista</div>
            <div className="font-display font-black text-xl text-gr">{formatCurrency(sim.afterRev)}</div>
          </div>
          <div className="bg-[rgba(255,0,88,.08)] border border-[rgba(255,0,88,.2)] rounded-2xl p-4 text-center">
            <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase text-pk mb-1">Incremental</div>
            <div className="font-display font-black text-xl text-pk">{formatCurrency(sim.gain)}</div>
          </div>
        </motion.div>

        {/* ROAS insight */}
        {sim.myRoas > 0 && !idks.leads && !idks.conv && !idks.tick && (
          <InsightBox
            variant={sim.myRoas >= sim.benchRoas ? 'gr' : sim.myRoas >= sim.benchRoas * 0.7 ? 'am' : 'pk'}
          >
            Seu ROAS estimado: <strong>{sim.myRoas.toFixed(1)}x</strong>.
            Benchmark do setor com artista: <strong>{sim.benchRoas}x</strong>.
            {sim.myRoas < sim.benchRoas * 0.7
              ? ' Artista melhora esse número.'
              : sim.myRoas >= sim.benchRoas
                ? ' Acima do benchmark. Com artista, escale o volume mantendo eficiência.'
                : ' Artista eleva CTR e reduz CPL — impacto direto.'
            }
          </InsightBox>
        )}

        <div className="mt-6">
          <Button onClick={() => goToSlide(8)}>
            Próximo →
          </Button>
        </div>
      </div>
    </div>
  );
}

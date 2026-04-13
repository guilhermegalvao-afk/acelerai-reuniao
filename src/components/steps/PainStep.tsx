import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { calculatePain } from '@/lib/calculators';
import { formatCurrency, formatNumber } from '@/lib/formatters';

export function PainStep() {
  const state = useAppStore();
  const { conv, tick, goToSlide: go } = state;
  const pain = calculatePain(state);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 text-center">
      <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Revelação · O custo da inação
      </div>

      <h2 className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] tracking-tight mb-8">
        A cada mês sem artista,<br/><span className="text-pk">você perde isso.</span>
      </h2>

      {/* Big number */}
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
        className="bg-[rgba(255,0,88,.06)] border border-[rgba(255,0,88,.2)] border-l-4 border-l-pk rounded-2xl p-8 mb-8 text-left"
      >
        <div className="font-display font-bold text-[11px] tracking-[.12em] uppercase text-pk mb-3">Potencial incremental — 6 meses</div>
        <div className="font-display font-black text-6xl md:text-8xl text-pk leading-none mb-4" style={{ textShadow: '0 0 40px rgba(255,0,88,.4)' }}>
          {formatCurrency(pain.pain6)}
        </div>
        <div className="text-sm leading-relaxed text-g1">
          +{formatNumber(pain.incLeads)} pessoas/mês extras × conversão {(conv * 100).toFixed(1)}% × ticket {formatCurrency(tick)} × 6 meses.
          <br/><span className="text-am font-semibold">Estimativa baseada em benchmarks. Não é garantia.</span>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { lbl: 'Audiência extra/mês', val: '+' + formatNumber(pain.incLeads), color: 'text-pk' },
          { lbl: 'Conversões extras/mês', val: '+' + Math.round(pain.addRev / tick), color: 'text-gr' },
          { lbl: 'Incremental/mês', val: formatCurrency(pain.addRev), color: 'text-am' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
            className="bg-s1 border border-s5 rounded-2xl p-4 text-center"
          >
            <div className="font-display font-bold text-[9px] tracking-[.1em] uppercase text-g3 mb-1">{s.lbl}</div>
            <div className={`font-display font-black text-xl ${s.color}`}>{s.val}</div>
          </motion.div>
        ))}
      </div>

      <button onClick={() => go(15)}
        className="font-display font-extrabold text-sm tracking-[.1em] uppercase text-white py-3.5 px-10 rounded-2xl border-none cursor-pointer"
        style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058)', boxShadow: '0 4px 24px rgba(255,0,88,.35)' }}
      >Ver benchmark do setor →</button>
    </div>
  );
}

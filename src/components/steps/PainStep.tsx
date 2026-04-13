import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { calculatePain } from '@/lib/calculators';
import { formatCurrency, formatNumber } from '@/lib/formatters';

export function PainStep() {
  const state = useAppStore();
  const { conv, tick, goToSlide: go } = state;
  const pain = calculatePain(state);

  return (
    <div className="w-full max-w-2xl mx-auto px-5 sm:px-8 py-10 sm:py-14 text-center">
      <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-5 flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Revelação · Custo da inação
      </p>

      <h2 className="font-display font-black text-[28px] sm:text-[36px] md:text-[42px] uppercase leading-[1.05] tracking-tight mb-8">
        A cada mês sem artista,<br/><span className="text-pk">você perde isso.</span>
      </h2>

      {/* Big number card */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        className="bg-pk/5 border border-pk/20 border-l-4 border-l-pk rounded-xl p-6 sm:p-8 mb-8 text-left"
      >
        <div className="text-[11px] font-medium text-pk uppercase tracking-wide mb-3">Potencial incremental — 6 meses</div>
        <div className="font-display font-black text-[36px] sm:text-[48px] md:text-[64px] lg:text-[72px] text-pk leading-none mb-3 break-words">
          {formatCurrency(pain.pain6)}
        </div>
        <div className="text-[13px] leading-relaxed text-g2">
          +{formatNumber(pain.incLeads)} pessoas/mês extras × conversão {(conv * 100).toFixed(1)}% × ticket {formatCurrency(tick)} × 6 meses.
          <br/><span className="text-am font-medium">Estimativa baseada em benchmarks. Não é garantia.</span>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2.5 mb-8">
        {[
          { lbl: 'Audiência extra/mês', val: '+' + formatNumber(pain.incLeads), cls: 'text-pk' },
          { lbl: 'Conversões extras/mês', val: '+' + Math.round(pain.addRev / tick), cls: 'text-gr' },
          { lbl: 'Incremental/mês', val: formatCurrency(pain.addRev), cls: 'text-am' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.06 }}
            className="bg-s1 border border-s3 rounded-xl p-4 text-center"
          >
            <div className="text-[10px] font-medium text-g3 uppercase tracking-wide mb-1">{s.lbl}</div>
            <div className={`text-[18px] font-bold font-display ${s.cls}`}>{s.val}</div>
          </motion.div>
        ))}
      </div>

      <button onClick={() => go(15)}
        className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 px-8 py-3 rounded-xl cursor-pointer transition-all duration-200"
      >Ver benchmark do setor →</button>
    </div>
  );
}

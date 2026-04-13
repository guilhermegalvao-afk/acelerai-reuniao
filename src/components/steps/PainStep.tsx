import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { calculatePain } from '@/lib/calculators';
import { formatCurrency, formatNumber } from '@/lib/formatters';

export function PainStep() {
  const state = useAppStore();
  const { conv, tick, goToSlide: go } = state;
  const pain = calculatePain(state);

  return (
    <div className="p-6 sm:p-10 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-6 sm:p-10 shadow-lg"
      >
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Revelação · Custo da inação
        </p>
        <h2 className="font-display font-black text-[28px] sm:text-[36px] uppercase leading-[1.05] tracking-tight mb-6">
          A cada mês sem artista, <span className="text-pk">você perde isso.</span>
        </h2>

        <div className="bg-pk/8 border border-pk/15 rounded-xl p-6 sm:p-8 mb-6">
          <div className="text-[11px] font-medium text-pk uppercase tracking-wide mb-2">Potencial incremental — 6 meses</div>
          <div className="font-display font-black text-[36px] sm:text-[48px] md:text-[56px] text-pk leading-none mb-3 break-words">
            {formatCurrency(pain.pain6)}
          </div>
          <div className="text-[13px] leading-relaxed text-g1">
            +{formatNumber(pain.incLeads)} pessoas/mês extras × conversão {(conv * 100).toFixed(1)}% × ticket {formatCurrency(tick)} × 6 meses.
            <br/><span className="text-am font-medium">Estimativa baseada em benchmarks. Não é garantia.</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-6">
          {[
            { lbl: 'Audiência extra/mês', val: '+' + formatNumber(pain.incLeads), cls: 'text-pk' },
            { lbl: 'Conversões/mês', val: '+' + Math.round(pain.addRev / tick), cls: 'text-gr' },
            { lbl: 'Incremental/mês', val: formatCurrency(pain.addRev), cls: 'text-am' },
          ].map((s, i) => (
            <div key={i} className="bg-s2 border border-s4 rounded-xl p-4 text-center">
              <div className="text-[10px] font-medium text-g3 uppercase tracking-wide mb-1">{s.lbl}</div>
              <div className={`text-[18px] font-bold font-display ${s.cls}`}>{s.val}</div>
            </div>
          ))}
        </div>

        <button onClick={() => go(15)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
        >Ver benchmark do setor →</button>
      </motion.div>
    </div>
  );
}

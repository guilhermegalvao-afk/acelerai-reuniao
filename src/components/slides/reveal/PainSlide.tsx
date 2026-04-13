import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';
import { calculatePain } from '@/lib/calculators';
import { formatCurrency, formatNumber } from '@/lib/formatters';

export function PainSlide() {
  const state = useAppStore();
  const { leads, conv, tick, goToSlide } = state;
  const pain = calculatePain(state);

  return (
    <div className="relative flex items-center justify-center flex-col text-center h-full overflow-y-auto px-6 py-8">
      <SlideBackground variant="reveal" />
      <div className="relative z-10 max-w-[700px] w-full">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4 justify-center w-full">
          <span className="w-[5px] h-[5px] rounded-full bg-pk shadow-[0_0_10px_rgba(255,0,88,.7)] animate-blink" />
          Fase 2 · Revelação · O custo da inação
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-black text-3xl md:text-4xl uppercase leading-[1.1] mb-6"
        >
          A cada mês sem artista,
          <br />
          <span className="text-pk">você perde isso.</span>
        </motion.h2>

        {/* Big pain number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
          className="
            bg-[rgba(255,0,88,.08)] border border-[rgba(255,0,88,.22)]
            border-l-4 border-l-pk
            rounded-2xl p-6 px-8 mb-6 text-left
          "
        >
          <div className="font-display font-bold text-[11px] tracking-[.14em] uppercase text-pk mb-2">
            Potencial incremental estimado — 6 meses
          </div>
          <div
            className="font-display font-black text-6xl md:text-8xl leading-none text-pk mb-3"
            style={{ textShadow: '0 0 40px rgba(255,0,88,.4)' }}
          >
            {formatCurrency(pain.pain6)}
          </div>
          <div className="font-body text-sm leading-relaxed text-g1">
            +{formatNumber(pain.incLeads)} pessoas/mês extras no topo de funil × conversão{' '}
            {(conv * 100).toFixed(1)}% × ticket {formatCurrency(tick)} × 6 meses.
            <br />
            <span className="text-am font-semibold">
              Estimativa baseada em benchmarks do setor. Não é garantia.
            </span>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { lbl: 'Audiência extra/mês', val: '+' + formatNumber(pain.incLeads), sub: 'topo do funil', color: 'text-pk' },
            { lbl: 'Conversões extras/mês', val: '+' + Math.round(pain.addRev / tick), sub: 'estimativa', color: 'text-gr' },
            { lbl: 'Incremental/mês', val: formatCurrency(pain.addRev), sub: 'potencial', color: 'text-am' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="
                bg-s1 border border-s5 rounded-xl p-4 text-center
                backdrop-blur-xl
              "
            >
              <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase text-g3 mb-1">{s.lbl}</div>
              <div className={`font-display font-black text-xl ${s.color}`}>{s.val}</div>
              <div className="font-body text-[10px] text-g3 mt-1">{s.sub}</div>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => goToSlide(15)}
          className="font-display font-extrabold text-[14px] tracking-[.12em] uppercase text-white py-3.5 px-10 rounded-[12px] border-none cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #FF1060, #FF0058, #CC0050)',
            boxShadow: '0 4px 28px rgba(255,0,88,.35), 0 0 60px rgba(255,0,88,.1)',
          }}
        >
          Ver benchmark do setor →
        </motion.button>
      </div>
    </div>
  );
}

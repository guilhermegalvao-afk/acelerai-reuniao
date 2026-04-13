import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { calculatePain } from '@/lib/calculators';
import { formatCurrency, formatNumber } from '@/lib/formatters';

export function PainSlide() {
  const state = useAppStore();
  const { leads, conv, tick, goToSlide } = state;
  const pain = calculatePain(state);

  return (
    <div className="flex items-center justify-center flex-col text-center h-full p-6 overflow-y-auto">
      <div className="absolute inset-0 z-0 bg-reveal-grad" />
      <div className="relative z-10 max-w-[680px] w-full">
        <Tag className="justify-center mb-3">Fase 2 · Revelação · O custo da inação</Tag>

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

        <Button onClick={() => goToSlide(15)}>
          Ver benchmark do setor →
        </Button>
      </div>
    </div>
  );
}

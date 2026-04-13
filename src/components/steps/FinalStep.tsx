import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { calculateInvestment } from '@/lib/calculators';
import { formatCurrency } from '@/lib/formatters';

export function FinalStep() {
  const { cities, invDur, goToSlide: go } = useAppStore();
  const avgPib = cities.length ? cities.reduce((s, c) => s + c.pib, 0) / cities.length : 5;
  const { priceMonth, total } = calculateInvestment(avgPib, invDur);

  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="bg-s1 border border-[rgba(255,255,255,.06)] rounded-3xl p-10 md:p-14 max-w-xl w-full text-center shadow-[0_24px_64px_rgba(0,0,0,.4)]">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="text-6xl mb-5"
        >🎉</motion.div>

        <h2 className="font-display font-black text-3xl md:text-4xl uppercase leading-[1.05] tracking-tight mb-3">
          Próximo passo:<br/><span className="text-pk">garantir a exclusividade.</span>
        </h2>

        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.6 }}
          className="h-[2px] w-48 mx-auto mb-5 origin-left"
          style={{ background: 'linear-gradient(90deg, transparent, #FF0058, #8B5CF6, transparent)' }}
        />

        <p className="text-g2 text-sm leading-relaxed mb-8 max-w-md mx-auto">
          Contrato e pagamento aqui — leva poucos minutos. Sua praça fica reservada a partir da assinatura.
        </p>

        {/* Summary */}
        <div className="bg-[rgba(255,0,88,.06)] border border-[rgba(255,0,88,.18)] rounded-xl p-5 mb-8 text-left">
          <div className="font-display font-bold text-[10px] tracking-[.12em] uppercase text-pk mb-3">Resumo da proposta</div>
          <div className="text-sm leading-[2] text-g1">
            Cidade: <strong className="text-white">{cities.length ? cities[0].name : '—'}</strong><br/>
            Investimento: <strong className="text-gr">{formatCurrency(total)} ({invDur}x {formatCurrency(priceMonth)}/mês)</strong><br/>
            <span className="text-g3 text-xs">Enxoval em D15 · Vigência começa na entrega</span>
          </div>
        </div>

        <div className="font-display font-bold text-[10px] tracking-[.14em] uppercase text-g3 mb-5">
          +10.000 empresas já usam o Aceleraí
        </div>

        <button onClick={() => go(0)}
          className="font-display font-bold text-[10px] tracking-[.08em] uppercase text-g2 bg-[rgba(255,255,255,.05)] border border-s5 py-2.5 px-6 rounded-xl cursor-pointer hover:bg-[rgba(255,255,255,.08)] hover:text-g1 transition-all"
        >↺ Novo diagnóstico</button>
      </div>
    </div>
  );
}

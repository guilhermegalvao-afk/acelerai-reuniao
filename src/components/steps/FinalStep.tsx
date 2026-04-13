import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { calculateInvestment } from '@/lib/calculators';
import { formatCurrency } from '@/lib/formatters';

export function FinalStep() {
  const { cities, invDur, goToSlide: go } = useAppStore();
  const avgPib = cities.length ? cities.reduce((s, c) => s + c.pib, 0) / cities.length : 5;
  const { priceMonth, total } = calculateInvestment(avgPib, invDur);

  return (
    <div className="min-h-full flex items-center justify-center px-5 py-12">
      <div className="bg-s1 border border-s3 rounded-2xl p-8 sm:p-12 max-w-lg w-full text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          className="text-5xl mb-5 inline-block"
        >🎉</motion.div>

        <h2 className="font-display font-black text-[28px] sm:text-[34px] uppercase leading-[1.05] tracking-tight mb-3">
          Próximo passo:<br/><span className="text-pk">garantir exclusividade.</span>
        </h2>

        <div className="h-px w-36 mx-auto mb-5 bg-gradient-to-r from-transparent via-pk/50 to-transparent" />

        <p className="text-[14px] text-g2 leading-relaxed mb-8 max-w-sm mx-auto">
          Contrato e pagamento aqui — leva poucos minutos. Sua praça fica reservada a partir da assinatura.
        </p>

        {/* Summary */}
        <div className="bg-pk/5 border border-pk/15 rounded-xl p-5 mb-8 text-left">
          <div className="text-[10px] font-medium text-pk uppercase tracking-wide mb-3">Resumo da proposta</div>
          <div className="text-[14px] leading-[2] text-g2">
            Cidade: <strong className="text-white">{cities.length ? cities[0].name : '—'}</strong><br/>
            Investimento: <strong className="text-gr">{formatCurrency(total)} ({invDur}x {formatCurrency(priceMonth)}/mês)</strong><br/>
            <span className="text-g3 text-[12px]">Enxoval em D15 · Vigência começa na entrega</span>
          </div>
        </div>

        <div className="text-[10px] font-medium text-g3 uppercase tracking-wide mb-5">+10.000 empresas já usam o Aceleraí</div>

        <button onClick={() => go(0)}
          className="text-[12px] font-medium text-g3 bg-s2 border border-s4 py-2 px-5 rounded-lg cursor-pointer hover:bg-s3 hover:text-g1 transition-all"
        >↺ Novo diagnóstico</button>
      </div>
    </div>
  );
}

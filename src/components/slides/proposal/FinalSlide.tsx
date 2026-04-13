import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';
import { calculateInvestment } from '@/lib/calculators';
import { formatCurrency } from '@/lib/formatters';

export function FinalSlide() {
  const state = useAppStore();
  const { cities, invDur, goToSlide } = state;

  const avgPib = cities.length
    ? cities.reduce((s, c) => s + c.pib, 0) / cities.length
    : 5;

  const { priceMonth, total } = calculateInvestment(avgPib, invDur);
  const cityName = cities.length ? cities[0].name : '—';

  return (
    <div className="relative flex items-center justify-center flex-col h-full overflow-y-auto px-6 py-8">
      <SlideBackground variant="reveal" />
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(255,0,88,.2) 0%, transparent 55%)',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
        className="relative z-10 bg-[rgba(12,14,22,.75)] backdrop-blur-[24px] border border-[rgba(255,255,255,.08)] rounded-[24px] p-10 md:p-14 max-w-[580px] w-[90%] shadow-[0_24px_64px_rgba(0,0,0,.5)] text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-[42px] mb-4"
        >
          🎉
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display font-black text-3xl md:text-4xl uppercase leading-[1.1] mb-3"
        >
          Próximo passo:
          <br />
          <span className="text-pk">garantir a exclusividade.</span>
        </motion.h2>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-0.5 mx-auto mb-5 bg-gradient-to-r from-transparent via-pk to-transparent"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="font-body text-sm text-g2 leading-relaxed mb-6 max-w-[400px] mx-auto"
        >
          Contrato e pagamento aqui — leva poucos minutos.
          Sua praça fica reservada a partir da assinatura.
        </motion.p>

        {/* Proposal summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="
            bg-[rgba(255,0,88,.07)] border border-[rgba(255,0,88,.2)]
            rounded-xl p-5 mb-6 text-left
          "
        >
          <div className="font-display font-bold text-[10px] tracking-[.12em] uppercase text-pk mb-3">
            Resumo da proposta
          </div>
          <div className="font-body text-sm leading-[2.1] text-g1">
            Cidade: <strong className="text-white">{cityName}</strong>
            <br />
            Investimento: <strong className="text-gr">{formatCurrency(total)} ({invDur}x {formatCurrency(priceMonth)}/mês)</strong>
            <br />
            <span className="text-g3 text-xs">
              Enxoval entregue em D15 · Vigência começa na entrega
            </span>
          </div>
        </motion.div>

        <div className="font-display font-bold text-[10px] tracking-[.16em] uppercase text-g3 mb-4">
          +10.000 empresas já usam o Aceleraí
        </div>

        <button
          onClick={() => goToSlide(0)}
          className="font-display font-bold text-[10px] tracking-[.1em] uppercase text-g2 bg-[rgba(255,255,255,.05)] border border-s5 py-2 px-5 rounded-[10px] cursor-pointer hover:bg-[rgba(255,255,255,.08)] hover:text-g1 transition-all mt-1.5"
        >
          ↺ Novo diagnóstico
        </button>
      </motion.div>
    </div>
  );
}

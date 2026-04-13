import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';

export function WelcomeSlide() {
  const goToSlide = useAppStore(s => s.goToSlide);

  return (
    <div className="flex items-center justify-center flex-col text-center h-full p-6 lg:p-8">
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse 80% 70% at 50% 40%, rgba(255,0,88,.12) 0%, transparent 55%),
            radial-gradient(ellipse 60% 50% at 25% 25%, rgba(139,92,246,.08) 0%, transparent 55%),
            radial-gradient(ellipse 50% 45% at 75% 75%, rgba(255,0,88,.06) 0%, transparent 55%)
          `,
        }} />
      </div>

      <GlassCard className="text-center max-w-[580px]">
        {/* Animated icon */}
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-5xl mb-6"
        >
          🚀
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-display font-black text-5xl md:text-7xl uppercase leading-[1.05] mb-4"
        >
          <span className="text-gradient">Diagnóstico</span>
          <br />
          <span className="text-white">Estratégico</span>
        </motion.h1>

        {/* Reveal line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-0.5 mx-auto mb-6 bg-gradient-to-r from-transparent via-pk to-transparent shadow-[0_0_10px_rgba(255,0,88,.35)]"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="font-body text-sm leading-relaxed text-g2 mb-8 max-w-md mx-auto"
        >
          Em 20 minutos, vamos diagnosticar o potencial real do seu negócio
          e mostrar como empresas do seu segmento estão acelerando com artistas nacionais.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex justify-center gap-8 mb-8 flex-wrap"
        >
          {[
            { val: '10.000+', lbl: 'Empresas ativas' },
            { val: '27%', lbl: 'Mais audiência' },
            { val: '4.6x', lbl: 'ROAS médio' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display font-black text-xl text-pk">{stat.val}</div>
              <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase text-g3">{stat.lbl}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <Button onClick={() => goToSlide(1)} pulse>
            Começar diagnóstico →
          </Button>
        </motion.div>
      </GlassCard>
    </div>
  );
}

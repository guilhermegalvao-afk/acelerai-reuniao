import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

export function WelcomeStep() {
  const go = useAppStore(s => s.goToSlide);

  return (
    <div className="min-h-full flex items-center justify-center px-5 py-12">
      <div className="text-center max-w-md w-full">
        <motion.div initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          className="text-6xl mb-8 inline-block"
        >🚀</motion.div>

        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-display font-black text-[44px] sm:text-[56px] md:text-[68px] uppercase leading-[.92] tracking-tight mb-4"
        >
          <span className="text-gradient">Diagnóstico</span><br/>
          Estratégico
        </motion.h1>

        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.5 }}
          className="h-px w-40 mx-auto mb-6 origin-left bg-gradient-to-r from-transparent via-pk to-transparent"
        />

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-[15px] text-g2 leading-relaxed mb-10 max-w-sm mx-auto"
        >
          Em 20 minutos, vamos diagnosticar o potencial real do seu negócio e mostrar como empresas do seu segmento estão acelerando.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
          className="flex justify-center gap-8 sm:gap-12 mb-10"
        >
          {[
            { v: '10.000+', l: 'Empresas' },
            { v: '+27%', l: 'Audiência' },
            { v: '4.6x', l: 'ROAS médio' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display font-black text-[22px] text-pk">{s.v}</div>
              <div className="text-[11px] text-g3 font-medium mt-0.5">{s.l}</div>
            </div>
          ))}
        </motion.div>

        <motion.button initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}
          onClick={() => go(1)}
          className="text-[15px] font-semibold text-white bg-pk hover:bg-pk2 px-10 py-3.5 rounded-xl cursor-pointer transition-all duration-200 animate-pulse-glow"
        >
          Começar →
        </motion.button>
      </div>
    </div>
  );
}

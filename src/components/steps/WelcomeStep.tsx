import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

export function WelcomeStep() {
  const go = useAppStore(s => s.goToSlide);

  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="text-center max-w-lg w-full">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }} className="text-7xl mb-8">
          🚀
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="font-display font-black text-5xl md:text-7xl uppercase leading-[.95] tracking-tight mb-3"
        >
          <span className="text-gradient">Diagnóstico</span><br/>
          <span className="text-white">Estratégico</span>
        </motion.h1>

        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4, duration: 0.6 }}
          className="h-[2px] w-48 mx-auto mb-6 origin-left"
          style={{ background: 'linear-gradient(90deg, transparent, #FF0058, #8B5CF6, transparent)' }}
        />

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="text-g2 text-[15px] leading-relaxed mb-10 max-w-md mx-auto"
        >
          Em 20 minutos, vamos diagnosticar o potencial real do seu negócio e mostrar como empresas do seu segmento estão acelerando com artistas nacionais.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="flex justify-center gap-10 mb-10"
        >
          {[
            { v: '10.000+', l: 'Empresas' },
            { v: '+27%', l: 'Audiência' },
            { v: '4.6x', l: 'ROAS médio' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display font-black text-2xl text-pk">{s.v}</div>
              <div className="font-display font-bold text-[9px] tracking-[.14em] uppercase text-g3 mt-0.5">{s.l}</div>
            </div>
          ))}
        </motion.div>

        <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
          onClick={() => go(1)}
          className="font-display font-extrabold text-[15px] tracking-[.12em] uppercase text-white py-4 px-14 rounded-2xl border-none cursor-pointer"
          style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058,#CC0050)', boxShadow: '0 4px 32px rgba(255,0,88,.4), 0 0 80px rgba(255,0,88,.1)' }}
        >
          Começar →
        </motion.button>
      </div>
    </div>
  );
}

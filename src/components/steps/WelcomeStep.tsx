import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

export function WelcomeStep() {
  const go = useAppStore(s => s.goToSlide);

  return (
    <div className="min-h-full flex items-center justify-center p-6 sm:p-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-8 sm:p-12 max-w-lg w-full text-center shadow-lg"
      >
        <div className="text-6xl mb-6">🚀</div>

        <h1 className="font-display font-black text-[40px] sm:text-[52px] uppercase leading-[.92] tracking-tight mb-3">
          <span className="text-gradient">Diagnóstico</span><br/>Estratégico
        </h1>

        <div className="h-px w-32 mx-auto mb-5 bg-gradient-to-r from-transparent via-pk/60 to-transparent" />

        <p className="text-[14px] text-g2 leading-relaxed mb-8 max-w-xs mx-auto">
          Em 20 minutos, vamos diagnosticar o potencial real do seu negócio e mostrar como empresas do seu segmento estão acelerando.
        </p>

        <div className="flex justify-center gap-8 mb-8">
          {[
            { v: '10.000+', l: 'Empresas' },
            { v: '+27%', l: 'Audiência' },
            { v: '4.6x', l: 'ROAS médio' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display font-black text-xl text-pk">{s.v}</div>
              <div className="text-[10px] text-g3 font-medium mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>

        <button onClick={() => go(1)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
        >Começar diagnóstico →</button>
      </motion.div>
    </div>
  );
}

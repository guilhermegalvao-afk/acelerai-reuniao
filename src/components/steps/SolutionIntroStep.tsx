import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

export function SolutionIntroStep() {
  const go = useAppStore(s => s.goToSlide);
  return (
    <div className="min-h-full flex items-center justify-center px-5 py-12">
      <div className="bg-s1 border border-s3 rounded-2xl p-8 sm:p-12 max-w-lg w-full text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          className="text-5xl mb-6 inline-block"
        >🎯</motion.div>

        <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
          className="font-display font-black text-[32px] sm:text-[40px] uppercase leading-[.95] tracking-tight mb-4"
        >
          Autoridade<br/><span className="text-pk">com artista.</span>
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.14 }}
          className="text-[14px] text-g2 leading-relaxed mb-8 max-w-sm mx-auto"
        >
          Uma celebridade nacional representando a sua marca — <strong className="text-g1">exclusivo para o seu segmento na sua praça.</strong>
        </motion.p>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { icon: '🔒', lbl: 'Exclusividade', desc: 'Segmento + praça' },
            { icon: '🎨', lbl: 'Enxoval', desc: 'Artes + vídeos' },
            { icon: '⚡', lbl: '15 dias', desc: 'Assinatura ao ar' },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.06 }}
              className="bg-s2 rounded-lg p-3 text-center"
            >
              <div className="text-2xl mb-1.5">{item.icon}</div>
              <div className="text-[11px] font-semibold text-pk uppercase tracking-wide">{item.lbl}</div>
              <div className="text-[11px] text-g3 mt-0.5">{item.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} onClick={() => go(3)}
          className="text-[15px] font-semibold text-white bg-pk hover:bg-pk2 px-10 py-3.5 rounded-xl cursor-pointer transition-all duration-200 animate-pulse-glow"
        >Começar diagnóstico →</motion.button>
      </div>
    </div>
  );
}

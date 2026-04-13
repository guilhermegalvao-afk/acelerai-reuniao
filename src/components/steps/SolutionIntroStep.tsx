import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

export function SolutionIntroStep() {
  const go = useAppStore(s => s.goToSlide);
  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="bg-s1 border border-[rgba(255,255,255,.06)] rounded-3xl p-10 md:p-14 max-w-xl w-full text-center shadow-[0_24px_64px_rgba(0,0,0,.4)]">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }} className="text-6xl mb-6">
          🎯
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-display font-black text-4xl md:text-5xl uppercase leading-[1] tracking-tight mb-5"
        >
          Autoridade<br/><span className="text-pk">com artista.</span>
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-g2 text-[15px] leading-relaxed mb-8 max-w-md mx-auto"
        >
          Uma celebridade nacional representando a sua marca — <strong className="text-g1">exclusivo para o seu segmento na sua praça.</strong> Confiança transferida. Autoridade instalada.
        </motion.p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: '🔒', lbl: 'Exclusividade', desc: 'Segmento + praça' },
            { icon: '🎨', lbl: 'Enxoval', desc: 'Artes + vídeos' },
            { icon: '⚡', lbl: '15 dias', desc: 'Assinatura ao ar' },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
              className="text-center"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="font-display font-bold text-[10px] tracking-[.1em] uppercase text-pk mb-0.5">{item.lbl}</div>
              <div className="text-[11px] text-g3">{item.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => go(3)}
          className="font-display font-extrabold text-[15px] tracking-[.12em] uppercase text-white py-4 px-14 rounded-2xl border-none cursor-pointer"
          style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058,#CC0050)', boxShadow: '0 4px 32px rgba(255,0,88,.4), 0 0 80px rgba(255,0,88,.1)' }}
        >
          Começar diagnóstico →
        </motion.button>
      </div>
    </div>
  );
}

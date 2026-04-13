import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

export function SolutionIntroStep() {
  const go = useAppStore(s => s.goToSlide);
  return (
    <div className="min-h-full flex items-center justify-center p-6 sm:p-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-8 sm:p-12 max-w-lg w-full text-center shadow-lg"
      >
        <div className="text-5xl mb-5">🎯</div>

        <h2 className="font-display font-black text-[32px] sm:text-[40px] uppercase leading-[.95] tracking-tight mb-4">
          Autoridade <span className="text-pk">com artista.</span>
        </h2>

        <p className="text-[14px] text-g2 leading-relaxed mb-8">
          Uma celebridade nacional representando a sua marca — <strong className="text-g1">exclusivo para o seu segmento na sua praça.</strong>
        </p>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { icon: '🔒', lbl: 'Exclusividade', desc: 'Segmento + praça' },
            { icon: '🎨', lbl: 'Enxoval', desc: 'Artes + vídeos' },
            { icon: '⚡', lbl: '15 dias', desc: 'Assinatura ao ar' },
          ].map((item, i) => (
            <div key={i} className="bg-s2 border border-s4 rounded-xl p-3 text-center">
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className="text-[11px] font-semibold text-pk uppercase">{item.lbl}</div>
              <div className="text-[10px] text-g3 mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>

        <button onClick={() => go(3)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
        >Começar diagnóstico →</button>
      </motion.div>
    </div>
  );
}

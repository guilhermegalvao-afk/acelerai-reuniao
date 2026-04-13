import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

const data = [
  { icon: '📱', val: '2h30', lbl: 'no celular/dia', desc: 'Atenção fragmentada em dezenas de estímulos por minuto.' },
  { icon: '🧠', val: '3s', lbl: 'para decidir', desc: 'Se não parou o scroll, não existiu para o cliente.' },
  { icon: '🔊', val: '+10x', lbl: 'concorrentes', desc: 'Todos na mesma praça gritando a mesma coisa.' },
  { icon: '⚡', val: '67%', lbl: 'recall c/ artista', desc: 'De cada 10 que viram, 6.7 lembram 24h depois.' },
];

export function ContextStep() {
  const go = useAppStore(s => s.goToSlide);
  return (
    <div className="min-h-full flex items-center justify-center px-5 py-12">
      <div className="text-center max-w-2xl w-full">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-[11px] font-medium text-pk tracking-wide uppercase mb-5 flex items-center justify-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> O cenário atual
        </motion.p>

        <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 }}
          className="font-display font-black text-[32px] sm:text-[44px] md:text-[52px] uppercase leading-[.95] tracking-tight mb-4"
        >
          Atenção é o novo<br/><span className="text-pk">petróleo.</span>
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.08 }}
          className="text-[15px] text-g2 leading-relaxed max-w-md mx-auto mb-10"
        >
          O cliente não te ouve. Não por falta de produto — por excesso de opções. <strong className="text-g1">Quem domina a atenção domina o mercado.</strong>
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {data.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.06 }}
              className="bg-s1 border border-s3 rounded-xl p-4 sm:p-5 text-center hover:border-s5 transition-colors duration-200"
            >
              <div className="text-2xl sm:text-3xl mb-2">{s.icon}</div>
              <div className="font-display font-black text-[22px] sm:text-[26px] text-pk leading-none mb-1">{s.val}</div>
              <div className="text-[10px] font-medium text-g3 uppercase tracking-wide mb-2">{s.lbl}</div>
              <div className="text-[12px] text-g2 leading-snug">{s.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} onClick={() => go(2)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 px-8 py-3 rounded-xl cursor-pointer transition-all duration-200"
        >Entendi. E agora? →</motion.button>
      </div>
    </div>
  );
}

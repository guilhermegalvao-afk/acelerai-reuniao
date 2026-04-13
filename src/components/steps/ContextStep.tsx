import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

const stats = [
  { icon: '📱', val: '2h30', lbl: 'no celular/dia', desc: 'Atenção fragmentada.' },
  { icon: '🧠', val: '3s', lbl: 'para decidir', desc: 'Se não parou, não existiu.' },
  { icon: '🔊', val: '+10x', lbl: 'concorrentes', desc: 'Todos gritando igual.' },
  { icon: '⚡', val: '67%', lbl: 'recall c/ artista', desc: '6.7 de 10 lembram 24h depois.' },
];

export function ContextStep() {
  const go = useAppStore(s => s.goToSlide);
  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="text-center max-w-2xl w-full">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> O cenário atual
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="font-display font-black text-4xl md:text-6xl uppercase leading-[1] tracking-tight mb-4"
        >
          Atenção é o novo<br/><span className="text-pk">petróleo.</span>
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="text-g2 text-[15px] leading-relaxed max-w-lg mx-auto mb-10"
        >
          O cliente não te ouve. Não por falta de produto — por excesso de opções. <strong className="text-g1">Quem domina a atenção domina o mercado.</strong>
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }}
              className="bg-s1 border border-[rgba(255,255,255,.06)] rounded-2xl p-5 text-center hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-display font-black text-2xl text-pk mb-1">{s.val}</div>
              <div className="font-display font-bold text-[8px] tracking-[.14em] uppercase text-g3 mb-2">{s.lbl}</div>
              <div className="text-[11px] text-g2 leading-snug">{s.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => go(2)}
          className="font-display font-extrabold text-sm tracking-[.1em] uppercase text-white py-3.5 px-10 rounded-2xl border-none cursor-pointer"
          style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058,#CC0050)', boxShadow: '0 4px 24px rgba(255,0,88,.35)' }}
        >
          Entendi. E agora? →
        </motion.button>
      </div>
    </div>
  );
}

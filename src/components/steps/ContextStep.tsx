import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

const data = [
  { icon: '📱', val: '2h30', lbl: 'no celular/dia' },
  { icon: '🧠', val: '3s', lbl: 'para decidir' },
  { icon: '🔊', val: '+10x', lbl: 'concorrentes' },
  { icon: '⚡', val: '67%', lbl: 'recall c/ artista' },
];

export function ContextStep() {
  const go = useAppStore(s => s.goToSlide);
  return (
    <div className="min-h-full flex items-center justify-center p-6 sm:p-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-8 sm:p-12 max-w-xl w-full shadow-lg"
      >
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> O cenário atual
        </p>

        <h2 className="font-display font-black text-[32px] sm:text-[40px] uppercase leading-[.95] tracking-tight mb-3">
          Atenção é o novo <span className="text-pk">petróleo.</span>
        </h2>

        <p className="text-[14px] text-g2 leading-relaxed mb-8">
          O cliente não te ouve. Não por falta de produto — por excesso de opções. <strong className="text-g1">Quem domina a atenção domina o mercado.</strong>
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {data.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="bg-s2 border border-s4 rounded-xl p-4 text-center"
            >
              <div className="text-2xl mb-1.5">{s.icon}</div>
              <div className="font-display font-black text-xl text-pk">{s.val}</div>
              <div className="text-[10px] text-g3 font-medium mt-0.5">{s.lbl}</div>
            </motion.div>
          ))}
        </div>

        <button onClick={() => go(2)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
        >Entendi. E agora? →</button>
      </motion.div>
    </div>
  );
}

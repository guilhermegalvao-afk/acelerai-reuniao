import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';

export function ContextSlide() {
  const goToSlide = useAppStore(s => s.goToSlide);

  const stats = [
    { icon: '📱', val: '2h30', lbl: 'no celular / dia', desc: 'Atenção fragmentada em dezenas de estímulos.' },
    { icon: '🧠', val: '3s', lbl: 'para decidir', desc: 'Scroll é implacável. Se não parou, não existiu.' },
    { icon: '🔊', val: '+10x', lbl: 'concorrentes', desc: 'Todo mundo gritando a mesma coisa na praça.' },
    { icon: '⚡', val: '67%', lbl: 'recall c/ artista', desc: 'De cada 10 que viram, 6.7 lembram 24h depois.' },
  ];

  return (
    <div className="relative flex items-center justify-center flex-col text-center h-full overflow-y-auto px-6 py-8">
      <SlideBackground variant="default" />

      <div className="relative z-10 max-w-[780px] w-full">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4"
        >
          <span className="w-[5px] h-[5px] rounded-full bg-pk shadow-[0_0_10px_rgba(255,0,88,.7)] animate-blink" />
          O problema de hoje
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display font-black text-4xl md:text-6xl uppercase leading-[1.05] mb-4 tracking-tight"
        >
          Atenção é o novo
          <br />
          <span className="text-pk">petróleo.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-body text-[15px] text-g2 leading-[1.7] max-w-[480px] mx-auto mb-10"
        >
          O cliente não te ouve. Não por falta de produto — por excesso de opções.
          <strong className="text-g1"> Quem domina a atenção domina o mercado.</strong>
        </motion.p>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
              whileHover={{ y: -4, borderColor: 'rgba(255,0,88,.25)' }}
              className="
                bg-[rgba(14,16,24,.85)] border border-[rgba(255,255,255,.06)]
                rounded-[18px] p-5 text-center
                backdrop-blur-xl
                transition-all duration-300
                shadow-[0_4px_24px_rgba(0,0,0,.3)]
              "
            >
              <div className="text-3xl mb-3 drop-shadow-[0_0_12px_rgba(255,0,88,.15)]">{s.icon}</div>
              <div className="font-display font-black text-3xl text-pk leading-none mb-1.5" style={{ textShadow: '0 0 20px rgba(255,0,88,.25)' }}>
                {s.val}
              </div>
              <div className="font-display font-bold text-[9px] tracking-[.14em] uppercase text-g3 mb-3">{s.lbl}</div>
              <div className="font-body text-[12px] text-g2 leading-[1.5]">{s.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => goToSlide(2)}
          className="
            font-display font-extrabold text-[14px] tracking-[.12em] uppercase
            text-white py-3.5 px-10
            rounded-[12px] border-none cursor-pointer
          "
          style={{
            background: 'linear-gradient(135deg, #FF1060, #FF0058, #CC0050)',
            boxShadow: '0 4px 28px rgba(255,0,88,.35), 0 0 60px rgba(255,0,88,.1)',
            textShadow: '0 1px 3px rgba(0,0,0,.3)',
          }}
        >
          Entendi. E agora? →
        </motion.button>
      </div>
    </div>
  );
}

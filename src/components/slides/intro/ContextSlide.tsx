import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';

export function ContextSlide() {
  const goToSlide = useAppStore(s => s.goToSlide);

  const stats = [
    { icon: '📱', val: '2h30', lbl: 'no celular / dia', desc: 'Atenção fragmentada em dezenas de estímulos.' },
    { icon: '🧠', val: '3s', lbl: 'para decidir', desc: 'Scroll é implacável. Se não parou, não existiu.' },
    { icon: '🔊', val: '+10x', lbl: 'concorrentes por praça', desc: 'Todo mundo gritando a mesma coisa.' },
    { icon: '⚡', val: '67%', lbl: 'brand recall c/ artista', desc: 'De cada 10 que viram, 6.7 lembram 24h depois.' },
  ];

  return (
    <div className="flex items-center justify-center flex-col text-center h-full p-6 overflow-y-auto">
      <div className="absolute inset-0 z-0 bg-default-grad" />

      <div className="relative z-10 max-w-[720px] w-full">
        <Tag className="justify-center mb-3">O problema de hoje</Tag>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.1] mb-3"
        >
          Atenção é o novo
          <br />
          <span className="text-pk">petróleo.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-body text-sm text-g2 leading-relaxed max-w-md mx-auto mb-8"
        >
          O cliente não te ouve. Não por falta de produto — por excesso de opções.
          Quem domina a atenção domina o mercado.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
              className="
                bg-[rgba(14,16,24,.8)] border border-[rgba(255,255,255,.06)]
                rounded-2xl p-4 text-center
                backdrop-blur-xl
                hover:border-[rgba(255,0,88,.2)] hover:-translate-y-1
                transition-all duration-300
                shadow-[0_4px_20px_rgba(0,0,0,.25)]
              "
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="font-display font-black text-2xl text-pk leading-none mb-1">{s.val}</div>
              <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase text-g3 mb-2">{s.lbl}</div>
              <div className="font-body text-[11px] text-g2 leading-snug">{s.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button onClick={() => goToSlide(2)}>
            Entendi. E agora? →
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

interface Props {
  title: string;
  accent: string;
  tag: string;
}

export function PlaceholderStep({ title, accent, tag }: Props) {
  const step = useAppStore(s => s.currentSlide);
  const go = useAppStore(s => s.goToSlide);

  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="text-center max-w-lg w-full">
        <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> {tag}
        </div>

        <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] tracking-tight mb-6"
        >
          {title}<br/><span className="text-pk">{accent}</span>
        </motion.h2>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="bg-s1 border border-s5 rounded-2xl p-8 mb-8"
        >
          <div className="text-4xl mb-3">🎨</div>
          <div className="text-sm text-g2">Conteúdo interativo baseado nos dados do seu diagnóstico.</div>
        </motion.div>

        <div className="flex gap-3 justify-center">
          <button onClick={() => go(step - 1)}
            className="font-display font-bold text-[11px] tracking-[.08em] uppercase text-g3 px-5 py-2.5 rounded-xl border border-s5 hover:text-g1 hover:border-[rgba(255,255,255,.12)] cursor-pointer transition-all"
          >← Anterior</button>
          <button onClick={() => go(step + 1)}
            className="font-display font-extrabold text-[12px] tracking-[.1em] uppercase text-white px-8 py-2.5 rounded-xl border-none cursor-pointer"
            style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058)', boxShadow: '0 2px 16px rgba(255,0,88,.3)' }}
          >Próximo →</button>
        </div>
      </div>
    </div>
  );
}

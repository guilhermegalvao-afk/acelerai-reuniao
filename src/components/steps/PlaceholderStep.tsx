import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

interface Props { title: string; accent: string; tag: string }

export function PlaceholderStep({ title, accent, tag }: Props) {
  const step = useAppStore(s => s.currentSlide);
  const go = useAppStore(s => s.goToSlide);

  return (
    <div className="min-h-full flex items-center justify-center px-5 py-12">
      <div className="text-center max-w-md w-full">
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> {tag}
        </p>

        <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="font-display font-black text-[28px] sm:text-[36px] md:text-[42px] uppercase leading-[1.05] tracking-tight mb-6"
        >
          {title}<br/><span className="text-pk">{accent}</span>
        </motion.h2>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="bg-s1 border border-s3 rounded-xl p-8 mb-8"
        >
          <div className="text-3xl mb-3">🎨</div>
          <div className="text-[13px] text-g2">Conteúdo interativo baseado nos dados do seu diagnóstico.</div>
        </motion.div>

        <div className="flex gap-2.5 justify-center">
          <button onClick={() => go(step - 1)}
            className="text-[13px] font-medium text-g3 px-5 py-2.5 rounded-lg border border-s3 hover:bg-s2 hover:text-g1 cursor-pointer transition-all"
          >← Anterior</button>
          <button onClick={() => go(step + 1)}
            className="text-[13px] font-semibold text-white bg-pk hover:bg-pk2 px-6 py-2.5 rounded-lg cursor-pointer transition-all"
          >Próximo →</button>
        </div>
      </div>
    </div>
  );
}

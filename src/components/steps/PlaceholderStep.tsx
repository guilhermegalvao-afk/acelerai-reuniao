import { motion } from 'framer-motion';

interface Props { title: string; accent: string; tag: string }

export function PlaceholderStep({ title, accent, tag }: Props) {
  return (
    <div className="w-full max-w-2xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> {tag}
      </p>

      <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="font-display font-black text-[28px] sm:text-[36px] md:text-[42px] uppercase leading-[1.05] tracking-tight mb-8"
      >
        {title}<br/><span className="text-pk">{accent}</span>
      </motion.h2>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="bg-s1 border border-s3 rounded-2xl p-8 sm:p-10"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-s3 flex items-center justify-center text-2xl shrink-0">🎨</div>
          <div>
            <div className="text-[14px] font-semibold text-white mb-0.5">Conteúdo em construção</div>
            <div className="text-[13px] text-g3">Baseado nos dados do seu diagnóstico</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-20 rounded-lg bg-s2 border border-s3 animate-pulse" />
          ))}
        </div>
      </motion.div>

      <p className="text-[12px] text-g3 mt-4">Use os botões abaixo para navegar.</p>
    </div>
  );
}

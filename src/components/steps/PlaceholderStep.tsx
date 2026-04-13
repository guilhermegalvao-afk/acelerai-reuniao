import { motion } from 'framer-motion';

interface Props { title: string; accent: string; tag: string }

export function PlaceholderStep({ title, accent, tag }: Props) {
  return (
    <div className="p-6 sm:p-10 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-6 sm:p-10 shadow-lg"
      >
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> {tag}
        </p>

        <h2 className="font-display font-black text-[28px] sm:text-[36px] uppercase leading-[1.05] tracking-tight mb-6">
          {title}<br/><span className="text-pk">{accent}</span>
        </h2>

        <div className="bg-s2 border border-s4 rounded-xl p-6 mb-4">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-s3 flex items-center justify-center text-2xl shrink-0">🎨</div>
            <div>
              <div className="text-[14px] font-semibold text-white">Conteúdo em construção</div>
              <div className="text-[13px] text-g3">Baseado nos dados do seu diagnóstico</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 rounded-lg bg-s3 border border-s4 animate-pulse" />
            ))}
          </div>
        </div>

        <p className="text-[12px] text-g3">Use os botões abaixo para navegar entre os passos.</p>
      </motion.div>
    </div>
  );
}

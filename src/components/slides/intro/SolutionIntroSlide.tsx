import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Tag } from '@/components/ui/Tag';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';

export function SolutionIntroSlide() {
  const goToSlide = useAppStore(s => s.goToSlide);

  return (
    <div className="flex items-center justify-center flex-col text-center h-full p-6 overflow-y-auto">
      <div className="absolute inset-0 z-0 bg-default-grad" />

      <GlassCard className="text-center max-w-[600px]">
        <Tag className="justify-center mb-4">A resposta</Tag>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-5xl mb-4"
        >
          🎯
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.1] mb-4"
        >
          Autoridade
          <br />
          <span className="text-pk">com artista.</span>
        </motion.h2>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '180px' }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-0.5 mx-auto mb-5 bg-gradient-to-r from-transparent via-pk to-transparent"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="font-body text-sm text-g2 leading-relaxed max-w-md mx-auto mb-6"
        >
          Uma celebridade nacional representando a sua marca —
          exclusivo para o seu segmento na sua praça.
          Confiança transferida. Autoridade instalada.
        </motion.p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { icon: '🔒', lbl: 'Exclusividade', desc: 'Segmento + praça' },
            { icon: '🎨', lbl: 'Enxoval completo', desc: 'Artes + vídeos' },
            { icon: '⚡', lbl: 'Em 15 dias', desc: 'Da assinatura ao ar' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
              className="text-center"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="font-display font-bold text-[10px] tracking-wide uppercase text-pk mb-1">{item.lbl}</div>
              <div className="font-body text-[11px] text-g3">{item.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <Button onClick={() => goToSlide(3)} pulse>
            Começar diagnóstico →
          </Button>
        </motion.div>
      </GlassCard>
    </div>
  );
}

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';

export function SolutionIntroSlide() {
  const goToSlide = useAppStore(s => s.goToSlide);

  return (
    <div className="relative flex items-center justify-center flex-col text-center h-full overflow-y-auto px-6 py-8">
      <SlideBackground variant="default" />

      {/* Glass card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
        className="
          relative z-10
          bg-[rgba(12,14,22,.75)] backdrop-blur-[24px]
          border border-[rgba(255,255,255,.08)]
          rounded-[24px] p-10 md:p-14
          max-w-[620px] w-[90%]
          shadow-[0_24px_64px_rgba(0,0,0,.5),0_0_0_1px_rgba(255,255,255,.04),inset_0_1px_0_rgba(255,255,255,.06)]
          text-center
        "
      >
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-5 justify-center"
        >
          <span className="w-[5px] h-[5px] rounded-full bg-pk shadow-[0_0_10px_rgba(255,0,88,.7)] animate-blink" />
          A resposta
        </motion.div>

        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-6xl mb-5 drop-shadow-[0_0_30px_rgba(255,0,88,.3)]"
        >
          🎯
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display font-black text-4xl md:text-6xl uppercase leading-[1.05] mb-5 tracking-tight"
        >
          Autoridade
          <br />
          <span className="text-pk">com artista.</span>
        </motion.h2>

        {/* Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 180 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-[2px] mx-auto mb-6"
          style={{ background: 'linear-gradient(90deg, transparent, #FF0058, rgba(139,92,246,.6), transparent)' }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="font-body text-[15px] text-g2 leading-[1.75] max-w-[420px] mx-auto mb-8"
        >
          Uma celebridade nacional representando a sua marca —
          <strong className="text-g1"> exclusivo para o seu segmento na sua praça.</strong>
          {' '}Confiança transferida. Autoridade instalada.
        </motion.p>

        {/* 3 features */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: '🔒', lbl: 'Exclusividade', desc: 'Segmento + praça' },
            { icon: '🎨', lbl: 'Enxoval completo', desc: 'Artes + vídeos' },
            { icon: '⚡', lbl: 'Em 15 dias', desc: 'Da assinatura ao ar' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl mb-2 drop-shadow-[0_0_12px_rgba(255,0,88,.15)]">{item.icon}</div>
              <div className="font-display font-bold text-[10px] tracking-[.08em] uppercase text-pk mb-1">{item.lbl}</div>
              <div className="font-body text-[12px] text-g3">{item.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ y: -3, boxShadow: '0 8px 44px rgba(255,0,88,.55), 0 0 90px rgba(255,0,88,.18)' }}
          whileTap={{ scale: 0.97 }}
          onClick={() => goToSlide(3)}
          className="font-display font-extrabold text-[15px] tracking-[.14em] uppercase text-white py-4 px-12 rounded-[14px] border-none cursor-pointer animate-ctaPulse"
          style={{
            background: 'linear-gradient(135deg, #FF1060, #FF0058, #CC0050)',
            boxShadow: '0 4px 32px rgba(255,0,88,.4), 0 0 70px rgba(255,0,88,.12), 0 0 0 1px rgba(255,0,88,.3)',
            textShadow: '0 1px 3px rgba(0,0,0,.3)',
          }}
        >
          Começar diagnóstico →
        </motion.button>
      </motion.div>
    </div>
  );
}

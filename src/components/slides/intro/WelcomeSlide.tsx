import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';

export function WelcomeSlide() {
  const goToSlide = useAppStore(s => s.goToSlide);

  return (
    <div className="relative flex items-center justify-center flex-col text-center h-full overflow-y-auto">
      <SlideBackground variant="reveal" showBar={false} />

      {/* Extra glow */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(255,0,88,.14) 0%, transparent 60%)',
      }} />

      {/* Glass card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
        className="
          relative z-10
          bg-[rgba(12,14,22,.75)] backdrop-blur-[24px]
          border border-[rgba(255,255,255,.08)]
          rounded-[24px] p-10 md:p-14
          max-w-[620px] w-[90%]
          shadow-[0_24px_64px_rgba(0,0,0,.5),0_0_0_1px_rgba(255,255,255,.04),inset_0_1px_0_rgba(255,255,255,.06)]
        "
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-6xl mb-6 drop-shadow-[0_0_30px_rgba(255,0,88,.3)]"
        >
          🚀
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-display font-black text-6xl md:text-8xl uppercase leading-[0.95] mb-5 tracking-tight"
        >
          <span className="text-gradient">Diagnóstico</span>
          <br />
          <span className="text-w">Estratégico</span>
        </motion.h1>

        {/* Reveal line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 200 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="h-[2px] mx-auto mb-7"
          style={{ background: 'linear-gradient(90deg, transparent, #FF0058, rgba(139,92,246,.6), transparent)' }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="font-body text-[15px] leading-[1.75] text-g2 mb-10 max-w-[420px] mx-auto"
        >
          Em 20 minutos, vamos diagnosticar o potencial real do seu negócio
          e mostrar como empresas do seu segmento estão acelerando com artistas nacionais.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center gap-10 mb-10"
        >
          {[
            { val: '10.000+', lbl: 'Empresas ativas' },
            { val: '27%', lbl: 'Mais audiência' },
            { val: '4.6x', lbl: 'ROAS médio' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="text-center"
            >
              <div className="font-display font-black text-2xl text-pk" style={{ textShadow: '0 0 20px rgba(255,0,88,.3)' }}>
                {stat.val}
              </div>
              <div className="font-display font-bold text-[9px] tracking-[.14em] uppercase text-g3 mt-1">{stat.lbl}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          whileHover={{ y: -3, boxShadow: '0 8px 44px rgba(255,0,88,.55), 0 0 90px rgba(255,0,88,.18)' }}
          whileTap={{ scale: 0.97 }}
          onClick={() => goToSlide(1)}
          className="
            font-display font-extrabold text-[15px] tracking-[.14em] uppercase
            text-white py-4 px-12
            rounded-[14px] border-none cursor-pointer
            animate-ctaPulse
          "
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

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { PAGE_IDS, PHASE_SPLASHES } from '@/data/phases';

export function PhaseSplash() {
  const currentSlide = useAppStore(s => s.currentSlide);
  const splashShown = useAppStore(s => s.splashShown);
  const markSplashShown = useAppStore(s => s.markSplashShown);
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState<{ icon: string; label: string; title: string; sub: string } | null>(null);

  useEffect(() => {
    const sid = PAGE_IDS[currentSlide];
    const splashData = PHASE_SPLASHES[sid];
    if (splashData && !splashShown[sid]) {
      setData(splashData);
      setVisible(true);
      markSplashShown(sid);
      const timer = setTimeout(() => setVisible(false), 1800);
      return () => clearTimeout(timer);
    }
  }, [currentSlide, splashShown, markSplashShown]);

  return (
    <AnimatePresence>
      {visible && data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => setVisible(false)}
          className="
            fixed inset-0 lg:left-[260px] z-[9000]
            flex flex-col items-center justify-center
            bg-[rgba(5,5,10,.98)]
            backdrop-blur-[40px]
            cursor-pointer
          "
        >
          {/* Background glows */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: `
              radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,0,88,.12) 0%, transparent 60%),
              radial-gradient(ellipse 60% 40% at 40% 40%, rgba(139,92,246,.09) 0%, transparent 55%),
              radial-gradient(ellipse 40% 50% at 60% 60%, rgba(200,0,120,.07) 0%, transparent 50%)
            `,
          }} />

          {/* Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-[52px] mb-4 drop-shadow-[0_0_24px_rgba(255,0,88,.35)]"
          >
            {data.icon}
          </motion.div>

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="font-display font-bold text-[11px] tracking-[.28em] uppercase text-pk mb-2.5"
            style={{ textShadow: '0 0 24px rgba(255,0,88,.45)' }}
          >
            {data.label}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="
              font-display font-black text-4xl md:text-6xl leading-[1.1] uppercase
              text-center whitespace-pre-line
              text-gradient-purple relative z-10
            "
          >
            {data.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="font-body text-sm leading-relaxed text-g2 mt-3 text-center max-w-[400px] relative z-10"
          >
            {data.sub}
          </motion.p>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="w-[200px] h-[3px] bg-s4 mt-6 overflow-hidden rounded-full relative z-10"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.6, duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
              className="h-full bg-gradient-to-r from-pk via-[#FF4488] to-purple rounded-full shadow-[0_0_14px_rgba(255,0,88,.55)]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

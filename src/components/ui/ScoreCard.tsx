import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Props {
  score: number;
  label?: string;
}

export function ScoreCard({ score, label = 'Score de diagnóstico' }: Props) {
  const [displayScore, setDisplayScore] = useState(0);
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, Math.round);

  useEffect(() => {
    const controls = animate(motionVal, score, {
      duration: 1.5,
      ease: [0.34, 1.56, 0.64, 1],
    });
    const unsub = rounded.on('change', v => setDisplayScore(v));
    return () => { controls.stop(); unsub(); };
  }, [score, motionVal, rounded]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      className="
        relative overflow-hidden rounded-[20px]
        bg-gradient-to-br from-[rgba(255,0,88,.14)] via-[rgba(139,92,246,.06)] to-[rgba(255,0,88,.04)]
        border-2 border-[rgba(255,0,88,.22)]
        p-6 px-7 text-center
        backdrop-blur-[16px]
        shadow-[0_0_48px_rgba(255,0,88,.12),0_18px_52px_rgba(0,0,0,.35)]
        animate-[scoreBorder_4s_ease-in-out_infinite]
      "
    >
      {/* Rotating conic gradient */}
      <div
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] animate-[scoreRotate_6s_linear_infinite]"
        style={{
          background: 'conic-gradient(transparent 0deg, rgba(255,0,88,.05) 60deg, rgba(139,92,246,.04) 120deg, transparent 180deg)',
        }}
      />
      <div className="relative z-10">
        <div
          className="font-display font-black text-7xl md:text-8xl leading-none text-pk"
          style={{
            textShadow: '0 0 45px rgba(255,0,88,.65), 0 0 90px rgba(255,0,88,.35), 0 0 140px rgba(139,92,246,.18)',
          }}
        >
          {displayScore}
        </div>
        <div className="font-display font-bold text-[9px] tracking-[.18em] uppercase text-g3 mt-1.5">
          {label}
        </div>
      </div>
    </motion.div>
  );
}

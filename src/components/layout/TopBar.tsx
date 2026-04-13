import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { PHASES, TOTAL_SLIDES } from '@/data/phases';
import { formatTimer } from '@/hooks/useTimer';

export function TopBar() {
  const currentSlide = useAppStore(s => s.currentSlide);
  const goToSlide = useAppStore(s => s.goToSlide);
  const timerSec = useAppStore(s => s.timerSec);
  const getCurrentPhase = useAppStore(s => s.getCurrentPhase);
  const getProgress = useAppStore(s => s.getProgress);
  const xp = useAppStore(s => s.xp);

  const phase = getCurrentPhase();
  const progress = getProgress() * 100;

  const phaseColors: Record<string, string> = {
    ph0: 'text-g2 border-s5',
    ph1: 'text-pk border-[rgba(255,0,88,.4)] bg-[rgba(255,0,88,.1)] shadow-[0_0_18px_rgba(255,0,88,.18)]',
    ph2: 'text-am border-[rgba(245,166,35,.4)] bg-[rgba(245,166,35,.1)] shadow-[0_0_18px_rgba(245,166,35,.18)]',
    ph3: 'text-gr border-[rgba(0,200,100,.4)] bg-[rgba(0,200,100,.1)] shadow-[0_0_18px_rgba(0,200,100,.18)]',
    ph4: 'text-bl border-[rgba(46,134,255,.4)] bg-[rgba(46,134,255,.1)] shadow-[0_0_18px_rgba(46,134,255,.18)]',
  };

  return (
    <header className="
      flex-shrink-0 h-11
      bg-gradient-to-b from-[rgba(10,10,16,.97)] to-[rgba(8,8,14,.95)]
      backdrop-blur-[40px]
      border-b border-[rgba(255,255,255,.03)]
      flex items-center justify-between
      px-5 lg:px-6
      relative z-[100]
      shadow-[0_1px_0_rgba(139,92,246,.06),0_4px_24px_rgba(0,0,0,.5)]
    ">
      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,0,88,.2)] to-transparent" />

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-pk shadow-[0_0_14px_var(--color-pk),0_0_35px_rgba(255,0,88,.45)]"
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Logo (mobile) */}
      <div className="lg:hidden font-display font-black text-[15px] lowercase">
        aceler<em className="text-pk not-italic">aí</em>
      </div>

      {/* Navigation dots */}
      <div className="hidden lg:flex items-center gap-1">
        {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`
              h-[5px] rounded-[3px] border-none cursor-pointer
              transition-all duration-300 ease-[cubic-bezier(.34,1.56,.64,1)]
              flex-shrink-0
              ${i === currentSlide
                ? 'bg-pk w-5 rounded shadow-[0_0_14px_rgba(255,0,88,.65),0_0_28px_rgba(255,0,88,.25)]'
                : i < currentSlide
                  ? 'bg-[rgba(255,0,88,.3)] w-[5px]'
                  : 'bg-[rgba(255,255,255,.06)] w-[5px]'
              }
            `}
          />
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* XP Counter */}
        {xp > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="
              flex items-center gap-1.5
              font-display font-bold text-[10px] tracking-[.1em] uppercase text-g3
              bg-[rgba(255,0,88,.04)] border border-[rgba(255,0,88,.12)]
              px-2.5 py-0.5 rounded-lg
            "
          >
            <span className="font-black text-sm text-pk">{xp}</span>
            <span>XP</span>
          </motion.div>
        )}

        {/* Phase pill */}
        <div className={`
          font-display font-bold text-[9px] tracking-[.18em] uppercase
          py-1 px-3.5 border rounded-lg whitespace-nowrap
          transition-all duration-350 backdrop-blur
          ${phaseColors[phase.cls] || phaseColors.ph0}
        `}>
          {phase.lbl}
        </div>

        {/* Timer */}
        <div className="
          flex items-center gap-1
          border border-[rgba(255,255,255,.05)]
          py-0.5 px-2.5 rounded-md
          bg-[rgba(255,255,255,.02)]
        ">
          <div className="w-[5px] h-[5px] rounded-full bg-pk animate-blink shadow-[0_0_8px_rgba(255,0,88,.7)]" />
          <span className={`
            font-display font-bold text-[13px] tracking-wide
            ${timerSec > 3600 ? 'text-pk' : 'text-g2'}
          `}>
            {formatTimer(timerSec)}
          </span>
        </div>
      </div>
    </header>
  );
}

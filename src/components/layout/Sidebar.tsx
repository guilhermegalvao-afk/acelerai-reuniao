import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { PHASES } from '@/data/phases';

export function Sidebar() {
  const currentSlide = useAppStore(s => s.currentSlide);
  const goToSlide = useAppStore(s => s.goToSlide);
  const getCurrentPhase = useAppStore(s => s.getCurrentPhase);
  const getProgress = useAppStore(s => s.getProgress);

  const currentPhase = getCurrentPhase();
  const progress = getProgress() * 100;

  return (
    <aside className="
      hidden lg:flex
      fixed top-0 left-0 bottom-0 w-[260px] z-[300]
      flex-col py-5
      bg-gradient-to-b from-[rgba(10,10,16,.99)] to-[rgba(6,6,10,.99)]
      backdrop-blur-[40px]
      border-r border-[rgba(255,255,255,.04)]
      shadow-[4px_0_40px_rgba(0,0,0,.6)]
    ">
      {/* Glow line on right edge */}
      <div className="absolute top-0 right-0 bottom-0 w-px bg-gradient-to-b from-[rgba(255,0,88,.25)] via-[rgba(139,92,246,.12)] to-transparent" />

      {/* Logo */}
      <div className="px-6 pb-6 border-b border-[rgba(255,255,255,.05)] mb-4">
        <div className="font-display font-black text-[17px] lowercase">
          aceler<em className="text-pk not-italic">aí</em>
        </div>
        <div className="font-body text-[10px] text-g3 mt-1 tracking-wide">
          Diagnóstico Estratégico
        </div>
      </div>

      {/* Phase Navigation */}
      <nav className="flex-1 px-4 flex flex-col gap-1">
        {PHASES.map((phase, i) => {
          const isDone = i < currentPhase.seg;
          const isActive = i === currentPhase.seg;

          return (
            <motion.button
              key={phase.lbl}
              whileHover={{ x: 4 }}
              onClick={() => goToSlide(phase.range[0])}
              className={`
                relative flex items-center gap-3 px-3.5 py-3 rounded-xl
                font-display font-bold text-xs tracking-[.12em] uppercase
                cursor-pointer transition-all duration-300 overflow-hidden
                ${isActive
                  ? 'text-pk bg-[rgba(255,0,88,.06)]'
                  : isDone
                    ? 'text-g2'
                    : 'text-g3 hover:text-g1 hover:bg-[rgba(255,255,255,.02)]'
                }
              `}
            >
              {/* Dot indicator */}
              <span
                className={`
                  w-2 h-2 rounded-full border-2 flex-shrink-0 transition-all duration-300
                  ${isActive
                    ? 'border-pk bg-pk shadow-[0_0_16px_rgba(255,0,88,.6),0_0_32px_rgba(255,0,88,.25)]'
                    : isDone
                      ? 'border-[rgba(255,0,88,.5)] bg-[rgba(255,0,88,.4)]'
                      : 'border-s5'
                  }
                `}
              />
              <span className="text-base flex-shrink-0 opacity-60">{phase.icon}</span>
              <span className="flex-1 text-left">{phase.lbl}</span>

              {/* Active/hover gradient overlay */}
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-[rgba(255,0,88,.14)] to-[rgba(139,92,246,.07)] -z-10"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Progress */}
      <div className="px-6 pt-4 border-t border-[rgba(255,255,255,.04)] mt-auto">
        <div className="font-display font-bold text-[9px] tracking-[.16em] uppercase text-g3 mb-2">
          Progresso
        </div>
        <div className="h-[3px] bg-s3 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-pk rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          />
        </div>
      </div>
    </aside>
  );
}

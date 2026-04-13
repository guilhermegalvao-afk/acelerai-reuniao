import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { useTimer } from '@/hooks/useTimer';
import { useKeyboard } from '@/hooks/useKeyboard';
import { PHASES, getPhase, TOTAL_SLIDES } from '@/data/phases';
import { formatTimer } from '@/hooks/useTimer';

import { WelcomeStep } from '@/components/steps/WelcomeStep';
import { ContextStep } from '@/components/steps/ContextStep';
import { SolutionIntroStep } from '@/components/steps/SolutionIntroStep';
import { SegmentStep } from '@/components/steps/SegmentStep';
import { CityStep } from '@/components/steps/CityStep';
import { RevenueStep } from '@/components/steps/RevenueStep';
import { ChallengeStep } from '@/components/steps/ChallengeStep';
import { SimulatorStep } from '@/components/steps/SimulatorStep';
import { CompetitorStep } from '@/components/steps/CompetitorStep';
import { HistoryStep } from '@/components/steps/HistoryStep';
import { InstagramStep } from '@/components/steps/InstagramStep';
import { GoalsStep } from '@/components/steps/GoalsStep';
import { DecisionStep } from '@/components/steps/DecisionStep';
import { ResumoStep } from '@/components/steps/ResumoStep';
import { PainStep } from '@/components/steps/PainStep';
import { PlaceholderStep } from '@/components/steps/PlaceholderStep';
import { FinalStep } from '@/components/steps/FinalStep';
import { ErrorBoundary } from '@/components/ErrorBoundary';

function StepContent() {
  const step = useAppStore(s => s.currentSlide);
  switch (step) {
    case 0: return <WelcomeStep />;
    case 1: return <ContextStep />;
    case 2: return <SolutionIntroStep />;
    case 3: return <SegmentStep />;
    case 4: return <CityStep />;
    case 5: return <RevenueStep />;
    case 6: return <ChallengeStep />;
    case 7: return <SimulatorStep />;
    case 8: return <CompetitorStep />;
    case 9: return <HistoryStep />;
    case 10: return <InstagramStep />;
    case 11: return <GoalsStep />;
    case 12: return <DecisionStep />;
    case 13: return <ResumoStep />;
    case 14: return <PainStep />;
    case 15: return <PlaceholderStep title="Benchmark do" accent="seu setor." tag="Revelação · Benchmark" />;
    case 16: return <PlaceholderStep title="Você vs." accent="o mercado." tag="Revelação · Comparação" />;
    case 17: return <PlaceholderStep title="Anatomia do" accent="funil." tag="Revelação · Funil" />;
    case 18: return <PlaceholderStep title="Topo turbinado." accent="Meio e fundo: você." tag="Funil + Artista" />;
    case 19: return <PlaceholderStep title="Empresas como a sua." accent="O que aconteceu." tag="Cases reais" />;
    case 20: return <PlaceholderStep title="Escolha o" accent="rosto da sua marca." tag="Casting" />;
    case 21: return <PlaceholderStep title="É assim que você vai" accent="aparecer." tag="Preview" />;
    case 22: return <PlaceholderStep title="As 4 ações que você" accent="precisa executar." tag="Plano de Ação" />;
    case 23: return <PlaceholderStep title="De agora até" accent="campanha ativa." tag="Timeline" />;
    case 24: return <PlaceholderStep title="Quero entender" accent="onde você está." tag="Alinhamento" />;
    case 25: return <PlaceholderStep title="O" accent="investimento." tag="Proposta" />;
    case 26: return <PlaceholderStep title="Tudo o que você" accent="está garantindo." tag="Garantias" />;
    case 27: return <FinalStep />;
    default: return <WelcomeStep />;
  }
}

export default function App() {
  useTimer();
  useKeyboard();

  const step = useAppStore(s => s.currentSlide);
  const timerSec = useAppStore(s => s.timerSec);
  const xp = useAppStore(s => s.xp);
  const next = useAppStore(s => s.nextSlide);
  const prev = useAppStore(s => s.prevSlide);
  const goTo = useAppStore(s => s.goToSlide);
  const phase = getPhase(step);
  const progress = (step / (TOTAL_SLIDES - 1)) * 100;
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll to top on step change
  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [step]);

  return (
    <div className="h-screen flex flex-col bg-bg">

      {/* ═══ TOP NAV ═══ */}
      <header className="shrink-0 h-14 flex items-center justify-between px-4 sm:px-6 border-b border-s3 bg-bg relative z-50 overflow-hidden">
        {/* Progress bar — thin line at bottom */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-pk transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />

        {/* Logo */}
        <div className="font-display font-black text-lg lowercase shrink-0">
          aceler<span className="text-pk">aí</span>
        </div>

        {/* Phase pills — center */}
        <nav className="hidden sm:flex items-center gap-1 mx-4 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {PHASES.map((p, i) => {
            const active = i === phase.seg;
            const done = i < phase.seg;
            const future = i > phase.seg;
            return (
              <button
                key={i}
                onClick={() => !future && goTo(p.range[0])}
                disabled={future}
                aria-label={`Fase: ${p.lbl}`}
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                  text-[11px] font-medium tracking-wide
                  transition-all duration-200 border
                  ${active
                    ? 'text-pk border-pk/30 bg-pk/8 cursor-pointer'
                    : done
                      ? 'text-g3 border-transparent hover:text-g2 hover:bg-s2 cursor-pointer'
                      : 'text-g3/30 border-transparent pointer-events-none'
                  }
                `}
              >
                <span className="text-sm">{p.icon}</span>
                <span className="hidden lg:inline">{p.lbl}</span>
              </button>
            );
          })}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-4 shrink-0">
          {xp > 0 && (
            <span className="text-[11px] font-medium text-g3">
              <span className="text-pk font-bold">{xp}</span> XP
            </span>
          )}
          <div className="flex items-center gap-1.5 text-[12px] text-g3 font-mono tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" />
            {formatTimer(timerSec)}
          </div>
        </div>
      </header>

      {/* ═══ CONTENT ═══ */}
      <main className="flex-1 overflow-hidden relative" aria-label="Diagnóstico estratégico">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            ref={scrollRef}
            className="absolute inset-0 overflow-y-auto overscroll-contain"
          >
            <ErrorBoundary><StepContent /></ErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ═══ BOTTOM BAR ═══ */}
      <footer className="shrink-0 h-14 flex items-center justify-between px-4 sm:px-6 border-t border-s3 bg-bg relative z-50">
        <button
          onClick={prev}
          disabled={step === 0}
          aria-label="Voltar ao passo anterior"
          className="
            text-[13px] font-medium text-g3 shrink-0
            px-3 sm:px-4 py-2 rounded-lg border border-s3
            hover:bg-s2 hover:text-g1 hover:border-s4
            disabled:opacity-20 disabled:pointer-events-none
            cursor-pointer transition-all duration-200
          "
        >
          <span className="sm:hidden">←</span>
          <span className="hidden sm:inline">← Voltar</span>
        </button>

        <span className="text-[12px] font-medium text-g3 tabular-nums">
          {step + 1} <span className="text-g3/40">/ {TOTAL_SLIDES}</span>
        </span>

        <button
          onClick={next}
          disabled={step === TOTAL_SLIDES - 1}
          aria-label="Próximo passo"
          className="
            text-[13px] font-semibold text-white shrink-0
            px-4 sm:px-5 py-2 rounded-lg
            bg-pk hover:bg-pk2
            disabled:opacity-20 disabled:pointer-events-none
            cursor-pointer transition-all duration-200
          "
        >
          <span className="sm:hidden">→</span>
          <span className="hidden sm:inline">Próximo →</span>
        </button>
      </footer>
    </div>
  );
}

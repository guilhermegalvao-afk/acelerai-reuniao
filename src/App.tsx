import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { useTimer } from '@/hooks/useTimer';
import { useKeyboard } from '@/hooks/useKeyboard';
import { PHASES, getPhase, TOTAL_SLIDES } from '@/data/phases';
import { formatTimer } from '@/hooks/useTimer';
import { ErrorBoundary } from '@/components/ErrorBoundary';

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

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  return (
    <div className="h-screen flex bg-bg text-white">

      {/* ═══ SIDEBAR ═══ */}
      <aside className="hidden lg:flex w-[280px] shrink-0 flex-col border-r border-s3 bg-s1">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-s3">
          <span className="font-display font-black text-xl lowercase tracking-tight">
            aceler<span className="text-pk">aí</span>
          </span>
          <span className="ml-2 text-[10px] font-medium text-g3 uppercase tracking-wider">reunião</span>
        </div>

        {/* Phase navigation */}
        <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
          {PHASES.map((p, i) => {
            const active = i === phase.seg;
            const done = i < phase.seg;
            const future = i > phase.seg;
            return (
              <button
                key={i}
                onClick={() => !future && goTo(p.range[0])}
                disabled={future}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-left w-full
                  text-[13px] font-medium transition-all duration-200
                  ${active
                    ? 'bg-pk/10 text-white border border-pk/20'
                    : done
                      ? 'text-g2 hover:bg-s2 hover:text-g1 cursor-pointer border border-transparent'
                      : 'text-g3/40 border border-transparent cursor-default'
                  }
                `}
              >
                <span className="text-lg w-6 text-center">{p.icon}</span>
                <span className="flex-1">{p.lbl}</span>
                {done && <span className="text-gr text-xs">✓</span>}
                {active && <span className="w-2 h-2 rounded-full bg-pk animate-pulse" />}
              </button>
            );
          })}
        </nav>

        {/* Progress */}
        <div className="px-6 py-4 border-t border-s3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium text-g3">Progresso</span>
            <span className="text-[11px] font-bold text-pk">{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-s3 rounded-full overflow-hidden">
            <div className="h-full bg-pk rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-[11px] text-g3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" />
              {formatTimer(timerSec)}
            </span>
            {xp > 0 && <span className="text-[11px] text-g3"><span className="text-pk font-bold">{xp}</span> XP</span>}
          </div>
        </div>
      </aside>

      {/* ═══ MAIN AREA ═══ */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Mobile header */}
        <header className="lg:hidden shrink-0 h-14 flex items-center justify-between px-4 border-b border-s3 bg-s1">
          <span className="font-display font-black text-base lowercase">aceler<span className="text-pk">aí</span></span>
          <div className="flex items-center gap-1 overflow-x-auto">
            {PHASES.map((p, i) => (
              <button key={i} onClick={() => i <= phase.seg && goTo(p.range[0])}
                className={`text-lg shrink-0 p-1 rounded ${i === phase.seg ? 'bg-pk/10' : ''} ${i > phase.seg ? 'opacity-30' : 'cursor-pointer'}`}
              >{p.icon}</button>
            ))}
          </div>
          <span className="text-[11px] text-g3 shrink-0 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" />{formatTimer(timerSec)}
          </span>
        </header>

        {/* Step indicator bar */}
        <div className="shrink-0 h-1 bg-s2">
          <div className="h-full bg-pk transition-all duration-700 ease-out" style={{ width: `${progress}%` }} />
        </div>

        {/* Content */}
        <main ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden bg-bg" aria-label="Diagnóstico estratégico">
          <div className="min-h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="w-full max-w-[800px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ErrorBoundary><StepContent /></ErrorBoundary>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="shrink-0 h-16 flex items-center justify-between px-6 border-t border-s3 bg-s1">
          <button
            onClick={prev} disabled={step === 0}
            className="text-[13px] font-medium text-g2 px-5 py-2.5 rounded-xl border border-s4 bg-s2 hover:bg-s3 hover:text-white disabled:opacity-20 disabled:pointer-events-none cursor-pointer transition-all"
          >← Voltar</button>

          <div className="flex items-center gap-3">
            <span className="text-[12px] text-g3 font-mono tabular-nums">{step + 1}/{TOTAL_SLIDES}</span>
            {/* Step dots for mobile */}
            <div className="hidden sm:flex items-center gap-0.5">
              {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
                <div key={i} className={`h-1 rounded-full transition-all duration-300 ${
                  i === step ? 'w-4 bg-pk' : i < step ? 'w-1 bg-pk/40' : 'w-1 bg-s4'
                }`} />
              ))}
            </div>
          </div>

          <button
            onClick={next} disabled={step === TOTAL_SLIDES - 1}
            className="text-[13px] font-semibold text-white px-6 py-2.5 rounded-xl bg-pk hover:bg-pk2 disabled:opacity-20 disabled:pointer-events-none cursor-pointer transition-all"
          >Continuar →</button>
        </footer>
      </div>
    </div>
  );
}

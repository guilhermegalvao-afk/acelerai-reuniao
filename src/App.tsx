import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useTimer } from '@/hooks/useTimer';
import { useKeyboard } from '@/hooks/useKeyboard';
import { PHASES, getPhase, TOTAL_SLIDES } from '@/data/phases';
import { formatTimer } from '@/hooks/useTimer';

// Steps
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
  const seg = useAppStore(s => s.seg);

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

  return (
    <div className="h-screen flex flex-col bg-bg overflow-hidden">

      {/* ─── TOP BAR ─── */}
      <header className="flex-shrink-0 h-12 flex items-center justify-between px-5 border-b border-[rgba(255,255,255,.06)] bg-[rgba(10,10,16,.95)] backdrop-blur-xl relative z-50">
        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 h-[2px] bg-pk transition-all duration-700 ease-out" style={{ width: `${progress}%`, boxShadow: '0 0 12px rgba(255,0,88,.6), 0 0 30px rgba(255,0,88,.3)' }} />

        {/* Logo */}
        <div className="font-display font-black text-base lowercase tracking-tight">
          aceler<span className="text-pk">aí</span>
        </div>

        {/* Center - Phase nav */}
        <div className="hidden md:flex items-center gap-1">
          {PHASES.map((p, i) => (
            <button
              key={i}
              onClick={() => goTo(p.range[0])}
              className={`
                flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-display font-bold tracking-[.1em] uppercase cursor-pointer transition-all duration-300 border
                ${i === phase.seg
                  ? 'text-pk border-[rgba(255,0,88,.3)] bg-[rgba(255,0,88,.08)]'
                  : i < phase.seg
                    ? 'text-g3 border-transparent bg-transparent'
                    : 'text-[rgba(255,255,255,.15)] border-transparent bg-transparent'
                }
              `}
            >
              <span className="text-xs">{p.icon}</span>
              <span className="hidden lg:inline">{p.lbl}</span>
            </button>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {xp > 0 && (
            <div className="flex items-center gap-1 text-[10px] font-display font-bold tracking-wider uppercase text-g3">
              <span className="text-pk font-black text-sm">{xp}</span> XP
            </div>
          )}
          <div className="flex items-center gap-1.5 text-g3 text-xs font-display font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" />
            {formatTimer(timerSec)}
          </div>
        </div>
      </header>

      {/* ─── MAIN ─── */}
      <main className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 overflow-y-auto"
          >
            <StepContent />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ─── BOTTOM BAR ─── */}
      <footer className="flex-shrink-0 h-14 flex items-center justify-between px-5 border-t border-[rgba(255,255,255,.06)] bg-[rgba(10,10,16,.95)] backdrop-blur-xl relative z-50">
        <button
          onClick={prev}
          disabled={step === 0}
          className="font-display font-bold text-[11px] tracking-[.08em] uppercase text-g3 px-4 py-2 rounded-lg border border-[rgba(255,255,255,.06)] hover:text-g1 hover:border-[rgba(255,255,255,.12)] disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer transition-all"
        >
          ← Anterior
        </button>

        <span className="font-display font-bold text-[10px] tracking-[.12em] uppercase text-g3">
          {step + 1} / {TOTAL_SLIDES}
        </span>

        <button
          onClick={next}
          disabled={step === TOTAL_SLIDES - 1}
          className="font-display font-extrabold text-[12px] tracking-[.1em] uppercase text-white px-6 py-2.5 rounded-xl border-none cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed transition-all"
          style={{
            background: 'linear-gradient(135deg, #FF1060, #FF0058)',
            boxShadow: '0 2px 16px rgba(255,0,88,.3)',
          }}
        >
          Próximo →
        </button>
      </footer>
    </div>
  );
}

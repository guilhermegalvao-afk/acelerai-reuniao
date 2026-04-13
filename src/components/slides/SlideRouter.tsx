import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';

// Intro slides
import { WelcomeSlide } from './intro/WelcomeSlide';
import { ContextSlide } from './intro/ContextSlide';
import { SolutionIntroSlide } from './intro/SolutionIntroSlide';

// Diagnostic slides
import { SegmentSlide } from './diagnostic/SegmentSlide';
import { CitySlide } from './diagnostic/CitySlide';
import { SimulatorSlide } from './diagnostic/SimulatorSlide';
import { GenericDiagSlide } from './diagnostic/GenericDiagSlide';

// Reveal slides
import { ResumoSlide } from './reveal/ResumoSlide';
import { PainSlide } from './reveal/PainSlide';

// Proposal slides
import { FinalSlide } from './proposal/FinalSlide';

import { getBenchmark } from '@/data/benchmarks';

const slideVariants = {
  initial: { opacity: 0, y: 12, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] as const } },
  exit: { opacity: 0, y: -12, scale: 0.985, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as const } },
};

function SlideWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={slideVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="absolute inset-0 pb-14"
    >
      {children}
    </motion.div>
  );
}

export function SlideRouter() {
  const currentSlide = useAppStore(s => s.currentSlide);
  const seg = useAppStore(s => s.seg);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0: return <WelcomeSlide />;
      case 1: return <ContextSlide />;
      case 2: return <SolutionIntroSlide />;
      case 3: return <SegmentSlide />;
      case 4: return <CitySlide />;
      case 5: return (
        <GenericDiagSlide
          tag="Fase 1 · Diagnóstico · Faturamento"
          title="Quanto fatura"
          titleAccent="por mês?"
          subtitle="Faixa aproximada. Usado apenas para calibrar o diagnóstico."
          stateKey="fat"
          options={[
            { label: 'Até R$50k', value: '30000' },
            { label: 'R$50k–100k', value: '75000' },
            { label: 'R$100k–300k', value: '200000' },
            { label: 'R$300k–500k', value: '400000' },
            { label: 'R$500k–1M', value: '750000' },
            { label: 'Acima de R$1M', value: '1500000' },
          ]}
          nextSlide={6}
          insight={(val) => {
            if (!val || !seg) return null;
            const b = getBenchmark(seg);
            const v = Number(val);
            let story = b.story_fat_mid;
            if (v < 50000) story = b.story_fat_low;
            else if (v >= 500000) story = b.story_fat_high;
            return { show: true, variant: 'pk' as const, content: story };
          }}
        />
      );
      case 6: return (
        <GenericDiagSlide
          tag="Fase 1 · Diagnóstico · Desafio"
          title="Qual o maior"
          titleAccent="desafio hoje?"
          subtitle="O que mais trava o crescimento."
          stateKey="desafio"
          options={[
            { label: 'Visibilidade', value: 'visibilidade', icon: '👁️' },
            { label: 'Gerar leads', value: 'leads', icon: '📥' },
            { label: 'Converter', value: 'conversao', icon: '🔄' },
            { label: 'Autoridade', value: 'autoridade', icon: '🏆' },
            { label: 'Ticket médio', value: 'ticket', icon: '💰' },
            { label: 'Retenção', value: 'retencao', icon: '🔒' },
          ]}
          nextSlide={7}
          insight={(val) => {
            if (!val || !seg) return null;
            const b = getBenchmark(seg);
            const key = `story_desafio_${val === 'leads' ? 'visibilidade' : val}`;
            const story = (b as Record<string, string | number | undefined>)[key] || b.story_desafio_visibilidade;
            return {
              show: true,
              variant: 'pk' as const,
              content: `${story}<br><span style="color:var(--color-pk);font-weight:700;">CPL benchmark: R$${b.cpl} · ROAS c/ artista: ${b.roas}x · Conversão média: ${b.conv}%</span>`,
            };
          }}
        />
      );
      case 7: return <SimulatorSlide />;
      case 8: return (
        <GenericDiagSlide
          tag="Fase 1 · Diagnóstico · Concorrência"
          title="Algum concorrente"
          titleAccent="já usa artista?"
          subtitle="Saber se o concorrente usa celebridade muda a urgência do diagnóstico."
          stateKey="conc"
          options={[
            { label: 'Sim', value: 'sim', icon: '⚡' },
            { label: 'Não', value: 'nao', icon: '✓' },
            { label: 'Não sei', value: 'ns', icon: '❓' },
          ]}
          nextSlide={9}
          insight={(val) => {
            if (!val || !seg) return null;
            const b = getBenchmark(seg);
            if (val === 'sim') return { show: true, variant: 'pk' as const, content: '⚡ ' + b.story_conc_sim };
            if (val === 'nao') return { show: true, variant: 'gr' as const, content: '✓ ' + b.story_conc_nao };
            return null;
          }}
        />
      );
      case 9: return (
        <GenericDiagSlide
          tag="Fase 1 · Diagnóstico · Histórico"
          title="Já usou algum tipo"
          titleAccent="de artista?"
          stateKey="hist_artista"
          options={[
            { label: 'Nunca', value: 'nunca' },
            { label: 'Microinfluenciador', value: 'micro' },
            { label: 'Influenciador digital', value: 'influencer' },
            { label: 'Celebridade', value: 'celebridade' },
          ]}
          nextSlide={10}
        />
      );
      case 10: return (
        <GenericDiagSlide
          tag="Fase 1 · Diagnóstico · Instagram"
          title="Como está o"
          titleAccent="seu Instagram?"
          stateKey="instaLevel"
          options={[
            { label: 'Não tenho', value: 'nao', icon: '❌' },
            { label: 'Fraco / básico', value: 'fraco', icon: '😐' },
            { label: 'Bom', value: 'bom', icon: '👍' },
            { label: 'Forte / profissional', value: 'forte', icon: '🔥' },
          ]}
          nextSlide={11}
        />
      );
      case 11: return (
        <GenericDiagSlide
          tag="Fase 1 · Diagnóstico · Objetivo"
          title="Qual o objetivo"
          titleAccent="nos próximos 90 dias?"
          subtitle="Pode selecionar mais de um."
          stateKey="metaObj"
          multi
          options={[
            { label: 'Reconhecimento', value: 'reconhecimento', icon: '🎯' },
            { label: 'Ticket médio', value: 'ticket', icon: '💰' },
            { label: 'Novos clientes', value: 'novosclientes', icon: '📥' },
            { label: 'Retenção', value: 'retencao', icon: '🔒' },
            { label: 'Expansão', value: 'expansao', icon: '🌎' },
            { label: 'Autoridade', value: 'autoridade', icon: '🏆' },
          ]}
          nextSlide={12}
        />
      );
      case 12: return (
        <GenericDiagSlide
          tag="Fase 1 · Diagnóstico · Decisor"
          title="Quem decide"
          titleAccent="a contratação?"
          stateKey="decisor"
          options={[
            { label: 'Eu decido sozinho', value: 'eu' },
            { label: 'Eu + sócio(s)', value: 'socios' },
            { label: 'Preciso de aprovação', value: 'aprovacao' },
            { label: 'Conselho / diretoria', value: 'conselho' },
          ]}
          nextSlide={13}
        />
      );
      case 13: return <ResumoSlide />;
      case 14: return <PainSlide />;
      // Slides 15-26: use placeholder with generic content
      case 15: case 16: case 17: case 18: case 19: case 20:
      case 21: case 22: case 23: case 24: case 25: case 26:
        return <PlaceholderSlide index={currentSlide} />;
      case 27: return <FinalSlide />;
      default: return <WelcomeSlide />;
    }
  };

  return (
    <div className="flex-1 overflow-hidden relative">
      <AnimatePresence mode="wait">
        <SlideWrapper key={currentSlide}>
          {renderSlide()}
        </SlideWrapper>
      </AnimatePresence>
    </div>
  );
}

// Placeholder for slides not yet fully implemented
function PlaceholderSlide({ index }: { index: number }) {
  const goToSlide = useAppStore(s => s.goToSlide);
  const titles: Record<number, { tag: string; title: string; accent: string }> = {
    15: { tag: 'Fase 2 · Revelação · Benchmark', title: 'Benchmark do', accent: 'seu setor.' },
    16: { tag: 'Fase 2 · Revelação · Comparação', title: 'Você vs.', accent: 'o mercado.' },
    17: { tag: 'Fase 2 · Revelação · Funil', title: 'Anatomia do', accent: 'funil.' },
    18: { tag: 'Fase 2 · Revelação · Funil + Artista', title: 'Topo turbinado.', accent: 'Meio e fundo: você.' },
    19: { tag: 'Fase 3 · Solução · Cases', title: 'Empresas como a sua.', accent: 'O que aconteceu.' },
    20: { tag: 'Fase 3 · Solução · Casting', title: 'Escolha o', accent: 'rosto da sua marca.' },
    21: { tag: 'Fase 3 · Solução · Preview', title: 'É assim que você vai', accent: 'aparecer.' },
    22: { tag: 'Fase 4 · Plano de ação', title: 'As 4 ações que você', accent: 'precisa executar.' },
    23: { tag: 'Fase 4 · Timeline', title: 'De agora até', accent: 'campanha ativa.' },
    24: { tag: 'Fase 4 · Alinhamento', title: 'Quero entender', accent: 'onde você está.' },
    25: { tag: 'Fase 4 · Investimento', title: 'O', accent: 'investimento.' },
    26: { tag: 'Fase 4 · Garantias', title: 'Tudo o que você', accent: 'está garantindo.' },
  };

  const data = titles[index] || { tag: 'Slide', title: 'Conteúdo', accent: 'em breve.' };

  return (
    <div className="relative flex items-center justify-center flex-col text-center h-full overflow-y-auto px-6 py-8">
      <div className="slide-bg slide-bg-default" />
      <div className="relative z-10 max-w-[600px] w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" />
          {data.tag}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.1] mb-6"
        >
          {data.title}
          <br />
          <span className="text-pk">{data.accent}</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="
            bg-[rgba(255,0,88,.04)] border border-[rgba(255,0,88,.12)]
            rounded-xl p-6 mb-6
          "
        >
          <div className="text-3xl mb-3">🎨</div>
          <div className="font-body text-sm text-g2">
            Conteúdo interativo sendo carregado com os dados do seu diagnóstico.
          </div>
        </motion.div>

        <div className="flex gap-3 justify-center">
          {index > 0 && (
            <motion.button
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => goToSlide(index - 1)}
              className="
                font-display font-bold text-xs tracking-[.1em] uppercase
                text-g3 border border-s5 py-2.5 px-5 rounded-xl
                hover:text-g1 hover:border-[rgba(255,255,255,.12)]
                transition-all cursor-pointer
              "
            >
              ← Anterior
            </motion.button>
          )}
          <motion.button
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => goToSlide(index + 1)}
            className="
              font-display font-extrabold text-sm tracking-[.12em] uppercase
              text-white bg-gradient-to-r from-pk to-pk2
              py-2.5 px-8 rounded-xl cursor-pointer
              shadow-[0_2px_20px_rgba(255,0,88,.3)]
              hover:shadow-[0_4px_28px_rgba(255,0,88,.45)]
              transition-all
            "
          >
            Próximo →
          </motion.button>
        </div>
      </div>
    </div>
  );
}

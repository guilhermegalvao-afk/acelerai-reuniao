import { DiagStep } from './DiagStep';
import { getBenchmark } from '@/data/benchmarks';
import { useAppStore } from '@/store/useAppStore';

export function ChallengeStep() {
  const seg = useAppStore(s => s.seg);
  return (
    <DiagStep
      tag="Diagnóstico · Desafio"
      title="Qual o maior" accent="desafio hoje?"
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
      nextStep={7}
      insight={(val) => {
        if (!val || !seg) return null;
        const b = getBenchmark(seg);
        const key = `story_desafio_${val === 'leads' ? 'visibilidade' : val}`;
        const story = (b as Record<string, unknown>)[key] || b.story_desafio_visibilidade;
        return (
          <>
            {String(story)}
            <br/>
            <span className="text-pk font-semibold">CPL: R${b.cpl} · ROAS: {b.roas}x · Conv: {b.conv}%</span>
          </>
        );
      }}
    />
  );
}

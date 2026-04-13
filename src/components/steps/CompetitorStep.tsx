import { DiagStep } from './DiagStep';
import { getBenchmark } from '@/data/benchmarks';
import { useAppStore } from '@/store/useAppStore';

export function CompetitorStep() {
  const seg = useAppStore(s => s.seg);
  return (
    <DiagStep
      tag="Diagnóstico · Concorrência"
      title="Algum concorrente" accent="já usa artista?"
      stateKey="conc"
      options={[
        { label: 'Sim', value: 'sim', icon: '⚡' },
        { label: 'Não', value: 'nao', icon: '✓' },
        { label: 'Não sei', value: 'ns', icon: '❓' },
      ]}
      nextStep={9}
      insight={(val) => {
        if (!val || !seg) return null;
        const b = getBenchmark(seg);
        if (val === 'sim') return <>⚡ {b.story_conc_sim}</>;
        if (val === 'nao') return <>✓ {b.story_conc_nao}</>;
        return null;
      }}
    />
  );
}

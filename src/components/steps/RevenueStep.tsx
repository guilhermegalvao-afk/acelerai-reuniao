import { DiagStep } from './DiagStep';
import { getBenchmark } from '@/data/benchmarks';
import { useAppStore } from '@/store/useAppStore';

export function RevenueStep() {
  const seg = useAppStore(s => s.seg);
  return (
    <DiagStep
      tag="Diagnóstico · Faturamento"
      title="Quanto fatura" accent="por mês?"
      subtitle="Faixa aproximada. Usado para calibrar o diagnóstico."
      stateKey="fat"
      options={[
        { label: 'Até R$50k', value: '30000' },
        { label: 'R$50k–100k', value: '75000' },
        { label: 'R$100k–300k', value: '200000' },
        { label: 'R$300k–500k', value: '400000' },
        { label: 'R$500k–1M', value: '750000' },
        { label: 'Acima de R$1M', value: '1500000' },
      ]}
      nextStep={6}
      insight={(val) => {
        if (!val || !seg) return null;
        const b = getBenchmark(seg);
        const v = Number(val);
        const story = v < 50000 ? b.story_fat_low : v >= 500000 ? b.story_fat_high : b.story_fat_mid;
        return <><strong className="text-white">{seg}.</strong> {story}</>;
      }}
    />
  );
}

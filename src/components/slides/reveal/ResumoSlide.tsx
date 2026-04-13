import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Tag } from '@/components/ui/Tag';
import { ScoreCard } from '@/components/ui/ScoreCard';
import { StatCard } from '@/components/ui/StatCard';
import { InsightBox } from '@/components/ui/InsightBox';
import { Button } from '@/components/ui/Button';
import { formatCurrency, formatNumber } from '@/lib/formatters';
import { getBenchmark } from '@/data/benchmarks';

export function ResumoSlide() {
  const state = useAppStore();
  const { seg, cities, fat, leads, conv, tick, idks, desafio, metaObj, cac, cacExact, decisor, conc, goToSlide, getDiagScore } = state;

  const score = getDiagScore();
  const bench = getBenchmark(seg);

  const cards = [
    { icon: '🎯', lbl: 'Segmento', val: seg || '—', sub: cities.length ? cities[0].name : '—' },
    { icon: '💰', lbl: 'Faturamento', val: formatCurrency(fat), sub: 'mensal bruto' },
    { icon: '📥', lbl: 'Leads/mês', val: idks.leads ? 'N/M' : formatNumber(leads), sub: 'contatos ativos' },
    { icon: '🔄', lbl: 'Conversão', val: idks.conv ? 'N/M' : (conv * 100).toFixed(1) + '%', sub: 'taxa atual' },
    { icon: '💳', lbl: 'Ticket', val: idks.tick ? 'N/M' : formatCurrency(tick), sub: 'médio' },
    { icon: '📊', lbl: 'CAC', val: cac === 'nd' ? 'N/M' : (cacExact > 0 ? formatCurrency(cacExact) : '—'), sub: 'custo aquisição' },
    { icon: '⚡', lbl: 'Desafio', val: desafio || metaObj[0] || '—', sub: 'principal' },
    { icon: '🏆', lbl: 'Decisor', val: decisor || '—', sub: 'quem decide' },
  ];

  const idkCount = Object.values(idks).filter(Boolean).length;

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 lg:p-8">
      <div className="absolute inset-0 z-0 bg-reveal-grad" />
      <div className="relative z-10 max-w-[820px] mx-auto w-full">
        <Tag className="mb-3">Resumo do diagnóstico</Tag>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-black text-3xl md:text-4xl uppercase leading-[1.1] mb-6"
        >
          Tudo o que você
          <br />
          <span className="text-pk">me contou.</span>
        </motion.h2>

        {/* Score + Cards */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 mb-6">
          <ScoreCard score={score} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {cards.map((card, i) => (
              <StatCard key={i} icon={card.icon} label={card.lbl} value={card.val} sub={card.sub} delay={i * 0.05} />
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="flex flex-col gap-2 mb-6">
          {idkCount > 0 && (
            <InsightBox variant="am">
              📌 {idkCount} métrica(s) sem dado. Cada "não sei" vira ação concreta no plano.
            </InsightBox>
          )}
          {conc === 'sim' && (
            <InsightBox variant="pk">
              ⚡ Concorrente já usa artista. Janela competitiva fechando — exclusividade é de quem assina primeiro.
            </InsightBox>
          )}
          {idkCount === 0 && conc !== 'sim' && (
            <InsightBox variant="gr">
              ✓ Base sólida. Pronto para ver o que os dados revelam sobre o seu mercado.
            </InsightBox>
          )}
        </div>

        {/* Synthesis */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="
            bg-[rgba(255,0,88,.04)] border border-[rgba(255,0,88,.12)]
            rounded-xl p-4 mb-6
            font-body text-sm leading-relaxed text-g2
          "
        >
          <strong className="text-white">{seg || 'Seu setor'}</strong> em{' '}
          <strong className="text-white">{cities.length ? cities[0].name : 'sua praça'}</strong>.
          Faturamento {formatCurrency(fat)}/mês.
          Desafio: <span className="text-pk font-bold">{desafio || metaObj[0] || 'crescimento'}</span>.{' '}
          {bench.story_seg.split('.').slice(0, 2).join('.') + '.'}
        </motion.div>

        <Button onClick={() => goToSlide(14)}>
          Ver o que os dados mostram →
        </Button>
      </div>
    </div>
  );
}

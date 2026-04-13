import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';
import { ScoreCard } from '@/components/ui/ScoreCard';
import { InsightBox } from '@/components/ui/InsightBox';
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
    <div className="relative flex flex-col h-full overflow-y-auto">
      <SlideBackground variant="reveal" />
      <div className="relative z-10 flex-1 p-6 lg:p-10 max-w-[860px] mx-auto w-full">
        <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-3">
          <span className="w-[5px] h-[5px] rounded-full bg-pk shadow-[0_0_10px_rgba(255,0,88,.7)] animate-blink" />
          Resumo do diagnóstico
        </div>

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
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5 mb-6">
          <ScoreCard score={score} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="bg-s1 border border-s5 rounded-[14px] p-3 border-t-2 border-t-pk hover:-translate-y-[3px] transition-transform duration-300"
              >
                <div className="text-base mb-1">{card.icon}</div>
                <div className="font-display font-bold text-[9px] tracking-[.12em] uppercase text-pk mb-0.5">{card.lbl}</div>
                <div className="font-display font-black text-[15px] text-w mb-0.5">{card.val}</div>
                <div className="font-body text-[10px] text-g3">{card.sub}</div>
              </motion.div>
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

        <motion.button
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => goToSlide(14)}
          className="font-display font-extrabold text-[14px] tracking-[.12em] uppercase text-white py-3.5 px-10 rounded-[12px] border-none cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #FF1060, #FF0058, #CC0050)',
            boxShadow: '0 4px 28px rgba(255,0,88,.35), 0 0 60px rgba(255,0,88,.1)',
          }}
        >
          Ver o que os dados mostram →
        </motion.button>
      </div>
    </div>
  );
}

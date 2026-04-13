import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { formatCurrency, formatNumber } from '@/lib/formatters';
import { getBenchmark } from '@/data/benchmarks';

export function ResumoStep() {
  const s = useAppStore();
  const { seg, cities, fat, leads, conv, tick, idks, desafio, metaObj, cac, cacExact, decisor, conc, goToSlide: go, getDiagScore } = s;
  const score = getDiagScore();
  const bench = getBenchmark(seg);

  const [disp, setDisp] = useState(0);
  const mv = useMotionValue(0);
  const rd = useTransform(mv, Math.round);
  useEffect(() => {
    const c = animate(mv, score, { duration: 1.2, ease: [0.34, 1.56, 0.64, 1] });
    const u = rd.on('change', v => setDisp(v));
    return () => { c.stop(); u(); };
  }, [score, mv, rd]);

  const cards = [
    { icon: '🎯', lbl: 'Segmento', val: seg || '—', sub: cities.length ? cities[0].name : '—' },
    { icon: '💰', lbl: 'Faturamento', val: formatCurrency(fat), sub: 'mensal' },
    { icon: '📥', lbl: 'Leads', val: idks.leads ? 'N/M' : formatNumber(leads), sub: '/mês' },
    { icon: '🔄', lbl: 'Conversão', val: idks.conv ? 'N/M' : (conv * 100).toFixed(1) + '%', sub: '' },
    { icon: '💳', lbl: 'Ticket', val: idks.tick ? 'N/M' : formatCurrency(tick), sub: 'médio' },
    { icon: '📊', lbl: 'CAC', val: cac === 'nd' ? 'N/M' : cacExact > 0 ? formatCurrency(cacExact) : '—', sub: '' },
    { icon: '⚡', lbl: 'Desafio', val: desafio || metaObj[0] || '—', sub: '' },
    { icon: '🏆', lbl: 'Decisor', val: decisor || '—', sub: '' },
  ];
  const idkCount = Object.values(idks).filter(Boolean).length;

  return (
    <div className="w-full max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Resumo do Diagnóstico
      </p>
      <h2 className="font-display font-black text-[28px] sm:text-[36px] md:text-[42px] uppercase leading-[1.1] tracking-tight mb-8">
        Tudo o que você <span className="text-pk">me contou.</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 mb-8">
        {/* Score */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="bg-pk/8 border border-pk/20 rounded-xl p-5 text-center flex flex-col items-center justify-center"
        >
          <div aria-live="polite" className="font-display font-black text-[56px] text-pk leading-none">{disp}</div>
          <div className="text-[10px] font-medium text-g3 uppercase tracking-wide mt-1">Score</div>
        </motion.div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {cards.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="bg-s1 border border-s3 border-t-2 border-t-pk/40 rounded-lg p-3"
            >
              <div className="text-sm mb-0.5">{c.icon}</div>
              <div className="text-[9px] font-medium text-pk uppercase tracking-wide">{c.lbl}</div>
              <div className="text-[13px] font-bold text-white truncate mt-0.5">{c.val}</div>
              {c.sub && <div className="text-[10px] text-g3">{c.sub}</div>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="flex flex-col gap-2 mb-8">
        {idkCount > 0 && (
          <div className="bg-am/5 border-l-2 border-l-am rounded-r-lg px-4 py-3 text-[13px] text-g2">
            📌 {idkCount} métrica(s) sem dado — cada uma vira ação no plano.
          </div>
        )}
        {conc === 'sim' && (
          <div className="bg-pk/5 border-l-2 border-l-pk rounded-r-lg px-4 py-3 text-[13px] text-g2">
            ⚡ Concorrente já usa artista. Exclusividade é de quem assina primeiro.
          </div>
        )}
        {idkCount === 0 && conc !== 'sim' && (
          <div className="bg-gr/5 border-l-2 border-l-gr rounded-r-lg px-4 py-3 text-[13px] text-g2">
            ✓ Base sólida. Pronto para ver o que os dados revelam.
          </div>
        )}
      </div>

      {/* Synthesis */}
      <div className="bg-s1 border border-s3 rounded-xl p-5 mb-8 text-[13px] leading-relaxed text-g2">
        <strong className="text-white">{seg || 'Seu setor'}</strong> em <strong className="text-white">{cities.length ? cities[0].name : 'sua praça'}</strong>.
        {' '}Faturamento {formatCurrency(fat)}/mês. Desafio: <span className="text-pk font-semibold">{desafio || metaObj[0] || 'crescimento'}</span>.
        {' '}{bench.story_seg.split('.').slice(0, 2).join('.') + '.'}
      </div>

      <button onClick={() => go(14)}
        className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 px-8 py-3 rounded-xl cursor-pointer transition-all duration-200"
      >Ver o que os dados mostram →</button>
    </div>
  );
}

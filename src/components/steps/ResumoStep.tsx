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
    { icon: '🎯', lbl: 'Segmento', val: seg || '—' },
    { icon: '💰', lbl: 'Faturamento', val: formatCurrency(fat) },
    { icon: '📥', lbl: 'Leads', val: idks.leads ? 'N/M' : formatNumber(leads) },
    { icon: '🔄', lbl: 'Conversão', val: idks.conv ? 'N/M' : (conv * 100).toFixed(1) + '%' },
    { icon: '💳', lbl: 'Ticket', val: idks.tick ? 'N/M' : formatCurrency(tick) },
    { icon: '📊', lbl: 'CAC', val: cac === 'nd' ? 'N/M' : cacExact > 0 ? formatCurrency(cacExact) : '—' },
    { icon: '⚡', lbl: 'Desafio', val: desafio || metaObj[0] || '—' },
    { icon: '🏆', lbl: 'Decisor', val: decisor || '—' },
  ];

  return (
    <div className="p-6 sm:p-10 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-6 sm:p-10 shadow-lg"
      >
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Resumo do Diagnóstico
        </p>
        <h2 className="font-display font-black text-[28px] sm:text-[36px] uppercase leading-[1.05] tracking-tight mb-6">
          Tudo o que você <span className="text-pk">me contou.</span>
        </h2>

        {/* Score */}
        <div className="bg-pk/8 border border-pk/15 rounded-xl p-6 text-center mb-6">
          <div aria-live="polite" className="font-display font-black text-[56px] text-pk leading-none">{disp}</div>
          <div className="text-[11px] font-medium text-g3 uppercase tracking-wide mt-1">Score de diagnóstico</div>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          {cards.map((c, i) => (
            <div key={i} className="bg-s2 border border-s4 border-t-2 border-t-pk/30 rounded-lg p-3">
              <div className="text-sm mb-0.5">{c.icon}</div>
              <div className="text-[9px] font-medium text-pk uppercase tracking-wide">{c.lbl}</div>
              <div className="text-[13px] font-bold text-white truncate mt-0.5">{c.val}</div>
            </div>
          ))}
        </div>

        {/* Insights */}
        {Object.values(idks).some(Boolean) && (
          <div className="bg-am/8 border border-am/15 rounded-xl p-4 mb-4 text-[13px] text-g1">
            📌 {Object.values(idks).filter(Boolean).length} métrica(s) sem dado — cada uma vira ação no plano.
          </div>
        )}
        {conc === 'sim' && (
          <div className="bg-pk/8 border border-pk/15 rounded-xl p-4 mb-4 text-[13px] text-g1">
            ⚡ Concorrente já usa artista. Exclusividade é de quem assina primeiro.
          </div>
        )}

        {/* Synthesis */}
        <div className="bg-s2 border border-s4 rounded-xl p-5 mb-6 text-[13px] leading-relaxed text-g2">
          <strong className="text-white">{seg || 'Seu setor'}</strong> em <strong className="text-white">{cities.length ? cities[0].name : 'sua praça'}</strong>.
          {' '}Faturamento {formatCurrency(fat)}/mês. Desafio: <span className="text-pk font-semibold">{desafio || metaObj[0] || 'crescimento'}</span>.
          {' '}{bench.story_seg.split('.').slice(0, 2).join('.') + '.'}
        </div>

        <button onClick={() => go(14)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
        >Ver o que os dados mostram →</button>
      </motion.div>
    </div>
  );
}

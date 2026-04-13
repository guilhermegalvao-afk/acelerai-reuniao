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

  // Animated score
  const [disp, setDisp] = useState(0);
  const mv = useMotionValue(0);
  const rd = useTransform(mv, Math.round);
  useEffect(() => {
    const c = animate(mv, score, { duration: 1.5, ease: [0.34, 1.56, 0.64, 1] });
    const u = rd.on('change', v => setDisp(v));
    return () => { c.stop(); u(); };
  }, [score, mv, rd]);

  const cards = [
    { icon: '🎯', lbl: 'Segmento', val: seg || '—', sub: cities.length ? cities[0].name : '—' },
    { icon: '💰', lbl: 'Faturamento', val: formatCurrency(fat), sub: 'mensal' },
    { icon: '📥', lbl: 'Leads', val: idks.leads ? 'N/M' : formatNumber(leads), sub: '/mês' },
    { icon: '🔄', lbl: 'Conversão', val: idks.conv ? 'N/M' : (conv * 100).toFixed(1) + '%', sub: 'taxa' },
    { icon: '💳', lbl: 'Ticket', val: idks.tick ? 'N/M' : formatCurrency(tick), sub: 'médio' },
    { icon: '📊', lbl: 'CAC', val: cac === 'nd' ? 'N/M' : cacExact > 0 ? formatCurrency(cacExact) : '—', sub: 'aquisição' },
    { icon: '⚡', lbl: 'Desafio', val: desafio || metaObj[0] || '—', sub: 'principal' },
    { icon: '🏆', lbl: 'Decisor', val: decisor || '—', sub: '' },
  ];

  const idkCount = Object.values(idks).filter(Boolean).length;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Resumo do Diagnóstico
      </div>
      <h2 className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] tracking-tight mb-8">
        Tudo o que você <span className="text-pk">me contou.</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-5 mb-8">
        {/* Score */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="bg-[rgba(255,0,88,.08)] border-2 border-[rgba(255,0,88,.22)] rounded-2xl p-6 text-center relative overflow-hidden"
          style={{ boxShadow: '0 0 48px rgba(255,0,88,.12), 0 16px 48px rgba(0,0,0,.3)' }}
        >
          <div className="font-display font-black text-7xl text-pk relative z-10" style={{ textShadow: '0 0 40px rgba(255,0,88,.5)' }}>{disp}</div>
          <div className="font-display font-bold text-[9px] tracking-[.16em] uppercase text-g3 mt-1">Score diagnóstico</div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {cards.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="bg-s1 border border-s5 border-t-2 border-t-pk rounded-xl p-3"
            >
              <div className="text-base mb-1">{c.icon}</div>
              <div className="font-display font-bold text-[8px] tracking-[.1em] uppercase text-pk mb-0.5">{c.lbl}</div>
              <div className="font-display font-black text-sm text-white truncate">{c.val}</div>
              {c.sub && <div className="text-[10px] text-g3">{c.sub}</div>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="flex flex-col gap-2 mb-8">
        {idkCount > 0 && (
          <div className="bg-[rgba(245,166,35,.04)] border-l-[3px] border-l-am rounded-r-xl p-3 text-sm text-[rgba(255,215,130,.85)]">
            📌 {idkCount} métrica(s) sem dado. Cada "não sei" vira ação concreta no plano.
          </div>
        )}
        {conc === 'sim' && (
          <div className="bg-[rgba(255,0,88,.04)] border-l-[3px] border-l-pk rounded-r-xl p-3 text-sm text-[rgba(255,160,190,.9)]">
            ⚡ Concorrente já usa artista. Exclusividade é de quem assina primeiro.
          </div>
        )}
        {idkCount === 0 && conc !== 'sim' && (
          <div className="bg-[rgba(0,200,100,.04)] border-l-[3px] border-l-gr rounded-r-xl p-3 text-sm text-[rgba(120,230,165,.85)]">
            ✓ Base sólida. Pronto para ver o que os dados revelam.
          </div>
        )}
      </div>

      {/* Synthesis */}
      <div className="bg-[rgba(255,0,88,.04)] border border-[rgba(255,0,88,.12)] rounded-xl p-5 mb-8 text-sm leading-relaxed text-g2">
        <strong className="text-white">{seg || 'Seu setor'}</strong> em <strong className="text-white">{cities.length ? cities[0].name : 'sua praça'}</strong>.
        Faturamento {formatCurrency(fat)}/mês. Desafio: <span className="text-pk font-bold">{desafio || metaObj[0] || 'crescimento'}</span>. {bench.story_seg.split('.').slice(0, 2).join('.') + '.'}
      </div>

      <button onClick={() => go(14)}
        className="font-display font-extrabold text-sm tracking-[.1em] uppercase text-white py-3.5 px-10 rounded-2xl border-none cursor-pointer"
        style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058)', boxShadow: '0 4px 24px rgba(255,0,88,.35)' }}
      >Ver o que os dados mostram →</button>
    </div>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { PIB } from '@/data/pib';
import { formatPibPct, pibLabel } from '@/lib/formatters';

export function CityStep() {
  const cities = useAppStore(s => s.cities);
  const addCity = useAppStore(s => s.addCity);
  const removeCity = useAppStore(s => s.removeCity);
  const addXP = useAppStore(s => s.addXP);
  const go = useAppStore(s => s.goToSlide);
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    if (!query || query.length < 2) return [];
    const lq = query.toLowerCase();
    return Object.keys(PIB).filter(c => c.toLowerCase().includes(lq) && !cities.some(x => x.name === c)).slice(0, 6);
  }, [query, cities]);

  const pick = (name: string) => {
    const d = PIB[name]; if (!d) return;
    addCity({ name, uf: d.uf, pib: d.pib, tier: d.tier }); addXP('cities'); setQuery('');
  };

  const top = [...cities].sort((a, b) => b.pib - a.pib)[0];

  return (
    <div className="p-6 sm:p-10 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="bg-s1 border border-s3 rounded-2xl p-6 sm:p-10 shadow-lg"
      >
        <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Diagnóstico · Praça
        </p>
        <h2 className="font-display font-black text-[28px] sm:text-[36px] uppercase leading-[1.05] tracking-tight mb-2">
          Onde você <span className="text-pk">atua?</span>
        </h2>
        <p className="text-[14px] text-g2 mb-6">Cidade onde quer exclusividade. Pode selecionar mais de uma.</p>

        <div className="relative mb-5">
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Digite a cidade..."
            className="w-full bg-s2 border border-s4 text-white text-[14px] py-3 px-4 rounded-xl outline-none focus:border-pk/50 transition-colors placeholder:text-g3" />
          <AnimatePresence>
            {matches.length > 0 && (
              <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                className="absolute top-full left-0 right-0 mt-1 z-50 bg-s2 border border-s4 rounded-xl overflow-hidden shadow-xl max-h-56 overflow-y-auto"
              >
                {matches.map(name => {
                  const d = PIB[name];
                  return (
                    <button key={name} onClick={() => pick(name)}
                      className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-s3 transition-colors cursor-pointer border-b border-s3 last:border-0"
                    >
                      <span className="text-[14px] text-white">{name} <span className="text-g3">- {d.uf}</span></span>
                      <span className="text-[12px] font-semibold text-pk">{formatPibPct(d.pib)} PIB</span>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <AnimatePresence>
            {cities.map(c => (
              <motion.div key={c.name} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-2 bg-pk/8 border border-pk/20 rounded-lg px-3 py-2"
              >
                <div>
                  <div className="text-[13px] font-semibold text-white">{c.name}</div>
                  <div className="text-[11px] text-pk">{formatPibPct(c.pib)} do PIB</div>
                </div>
                <button onClick={() => removeCity(c.name)} aria-label={`Remover ${c.name}`}
                  className="text-g3 hover:text-pk text-base leading-none cursor-pointer p-1.5 -m-0.5 rounded hover:bg-pk/10 transition-all">×</button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {top && (
          <div className="bg-pk/8 border border-pk/15 rounded-xl p-4 mb-6 text-[13px] text-g1">
            <strong className="text-white">{top.name}</strong>: {formatPibPct(top.pib)} do PIB nacional. {pibLabel(top.pib)}
          </div>
        )}

        {cities.length > 0 && (
          <button onClick={() => go(5)}
            className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 w-full py-3.5 rounded-xl cursor-pointer transition-all"
          >Continuar →</button>
        )}
      </motion.div>
    </div>
  );
}

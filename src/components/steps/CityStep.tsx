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
    addCity({ name, uf: d.uf, pib: d.pib, tier: d.tier });
    addXP('cities'); setQuery('');
  };

  const top = [...cities].sort((a, b) => b.pib - a.pib)[0];

  return (
    <div className="w-full max-w-2xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <p className="text-[11px] font-medium text-pk tracking-wide uppercase mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Diagnóstico · Praça
      </p>
      <h2 className="font-display font-black text-[28px] sm:text-[36px] md:text-[42px] uppercase leading-[1.1] tracking-tight mb-2">
        Onde você <span className="text-pk">atua?</span>
      </h2>
      <p className="text-[14px] text-g2 mb-8">Cidade onde quer exclusividade. Pode selecionar mais de uma.</p>

      {/* Search */}
      <div className="relative mb-5">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Digite a cidade..."
          className="w-full bg-s1 border border-s3 text-white text-[14px] py-3 px-4 rounded-xl outline-none focus:border-pk/50 transition-colors placeholder:text-g3" />
        <AnimatePresence>
          {matches.length > 0 && (
            <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
              className="absolute top-full left-0 right-0 mt-1.5 z-50 bg-s1 border border-s3 rounded-xl overflow-hidden shadow-xl max-h-56 overflow-y-auto"
            >
              {matches.map(name => {
                const d = PIB[name];
                return (
                  <button key={name} onClick={() => pick(name)}
                    className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-s2 transition-colors cursor-pointer border-b border-s2 last:border-0"
                  >
                    <span className="text-[14px] text-white">{name} <span className="text-g3">- {d.uf}</span></span>
                    <span className="text-[12px] font-medium text-pk">{formatPibPct(d.pib)} PIB</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Selected tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        <AnimatePresence>
          {cities.map(c => (
            <motion.div key={c.name} layout
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-2.5 bg-pk/8 border border-pk/25 rounded-lg px-3 py-2"
            >
              <div>
                <div className="text-[13px] font-semibold text-white leading-tight">{c.name}</div>
                <div className="text-[11px] text-pk">{formatPibPct(c.pib)} do PIB</div>
              </div>
              <button onClick={() => removeCity(c.name)} aria-label={`Remover ${c.name}`}
                className="text-g3 hover:text-pk text-base leading-none cursor-pointer transition-colors p-2 -m-1 rounded-md hover:bg-pk/10">×</button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Insight */}
      {top && (
        <div className="bg-pk/5 border-l-2 border-l-pk rounded-r-lg px-4 py-3 mb-8 text-[13px] text-g2">
          <strong className="text-white">{top.name}</strong>: {formatPibPct(top.pib)} do PIB nacional. {pibLabel(top.pib)}
        </div>
      )}

      {cities.length > 0 && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} onClick={() => go(5)}
          className="text-[14px] font-semibold text-white bg-pk hover:bg-pk2 px-8 py-3 rounded-xl cursor-pointer transition-all duration-200"
        >Continuar →</motion.button>
      )}
    </div>
  );
}

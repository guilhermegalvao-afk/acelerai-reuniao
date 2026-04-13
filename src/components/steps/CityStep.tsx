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
    return Object.keys(PIB).filter(c => c.toLowerCase().includes(lq) && !cities.some(x => x.name === c)).slice(0, 8);
  }, [query, cities]);

  const pick = (name: string) => {
    const d = PIB[name]; if (!d) return;
    addCity({ name, uf: d.uf, pib: d.pib, tier: d.tier });
    addXP('cities'); setQuery('');
  };

  const top = [...cities].sort((a, b) => b.pib - a.pib)[0];

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-pk animate-blink" /> Diagnóstico · Praça
      </div>
      <h2 className="font-display font-black text-3xl md:text-5xl uppercase leading-[1.05] tracking-tight mb-2">
        Onde você <span className="text-pk">atua?</span>
      </h2>
      <p className="text-g2 text-sm mb-8">Cidade onde quer exclusividade. Pode selecionar mais de uma.</p>

      {/* Search */}
      <div className="relative mb-5 max-w-md">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Digite a cidade..."
          className="w-full bg-s1 border border-s5 text-white text-sm py-3 px-4 rounded-xl outline-none focus:border-pk focus:shadow-[0_0_20px_rgba(255,0,88,.1)] transition-all placeholder:text-g3" />
        <AnimatePresence>
          {matches.length > 0 && (
            <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
              className="absolute top-full left-0 right-0 mt-1 z-50 bg-s1 border border-s5 rounded-xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,.5)] max-h-60 overflow-y-auto"
            >
              {matches.map(name => {
                const d = PIB[name];
                return (
                  <button key={name} onClick={() => pick(name)}
                    className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[rgba(255,0,88,.06)] transition-colors cursor-pointer border-b border-[rgba(255,255,255,.03)]"
                  >
                    <span className="text-sm text-white">{name} - {d.uf}</span>
                    <span className="font-display font-bold text-xs text-pk">{formatPibPct(d.pib)} PIB</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Selected */}
      <div className="flex flex-wrap gap-2 mb-6">
        <AnimatePresence>
          {cities.map(c => (
            <motion.div key={c.name} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-2 bg-[rgba(255,0,88,.08)] border border-[rgba(255,0,88,.2)] rounded-xl px-3 py-2"
            >
              <div>
                <div className="font-display font-bold text-sm text-white">{c.name}</div>
                <div className="font-display font-bold text-[10px] text-pk">{formatPibPct(c.pib)} do PIB</div>
              </div>
              <button onClick={() => removeCity(c.name)} className="text-g3 hover:text-pk text-lg leading-none cursor-pointer transition-colors">×</button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {top && (
        <div className="bg-[rgba(255,0,88,.04)] border-l-[3px] border-l-pk rounded-r-xl p-4 mb-8 text-sm text-[rgba(255,160,190,.9)]">
          <strong className="text-white">{top.name}</strong>: {formatPibPct(top.pib)} do PIB nacional. {pibLabel(top.pib)}
        </div>
      )}

      {cities.length > 0 && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => go(5)}
          className="font-display font-extrabold text-sm tracking-[.1em] uppercase text-white py-3.5 px-10 rounded-2xl border-none cursor-pointer"
          style={{ background: 'linear-gradient(135deg,#FF1060,#FF0058)', boxShadow: '0 4px 24px rgba(255,0,88,.35)' }}
        >Próximo →</motion.button>
      )}
    </div>
  );
}

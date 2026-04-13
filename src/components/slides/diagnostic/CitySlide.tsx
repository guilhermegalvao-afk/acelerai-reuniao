import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { SlideBackground } from '@/components/ui/SlideBackground';
import { InsightBox } from '@/components/ui/InsightBox';
import { PIB } from '@/data/pib';
import { formatPibPct, pibLabel } from '@/lib/formatters';

export function CitySlide() {
  const cities = useAppStore(s => s.cities);
  const addCity = useAppStore(s => s.addCity);
  const removeCity = useAppStore(s => s.removeCity);
  const addXP = useAppStore(s => s.addXP);
  const goToSlide = useAppStore(s => s.goToSlide);
  const [query, setQuery] = useState('');
  const [showDrop, setShowDrop] = useState(false);

  const matches = useMemo(() => {
    if (!query || query.length < 2) return [];
    const lq = query.toLowerCase();
    return Object.keys(PIB)
      .filter(c => c.toLowerCase().includes(lq) && !cities.some(x => x.name === c))
      .slice(0, 8);
  }, [query, cities]);

  const handleSelect = (name: string) => {
    const d = PIB[name];
    if (!d) return;
    addCity({ name, uf: d.uf, pib: d.pib, tier: d.tier });
    addXP('cities');
    setQuery('');
    setShowDrop(false);
  };

  const topCity = [...cities].sort((a, b) => b.pib - a.pib)[0];

  return (
    <div className="relative flex flex-col h-full overflow-y-auto">
      <SlideBackground />
      <div className="relative z-10 flex-1 p-6 lg:p-10 max-w-[860px] mx-auto w-full">
        <div className="inline-flex items-center gap-2 font-display font-bold text-[10px] tracking-[.16em] uppercase text-pk mb-3">
          <span className="w-[5px] h-[5px] rounded-full bg-pk shadow-[0_0_10px_rgba(255,0,88,.7)] animate-blink" />
          Fase 1 · Diagnóstico · Praça
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-black text-3xl md:text-4xl uppercase leading-[1.1] mb-2"
        >
          Onde você
          <br />
          <span className="text-pk">atua?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-body text-sm text-g2 mb-6"
        >
          Cidade onde quer exclusividade. Pode selecionar mais de uma.
        </motion.p>

        {/* Search input */}
        <div className="relative mb-4 max-w-md">
          <input
            value={query}
            onChange={e => { setQuery(e.target.value); setShowDrop(true); }}
            onFocus={() => setShowDrop(true)}
            placeholder="Digite a cidade..."
            className="
              w-full bg-[rgba(14,16,24,.8)] border border-s5
              text-white font-body text-sm
              py-3 px-4 rounded-xl
              outline-none
              focus:border-pk focus:shadow-[0_0_20px_rgba(255,0,88,.15)]
              transition-all duration-300
              placeholder:text-g3
            "
          />

          {/* Dropdown */}
          <AnimatePresence>
            {showDrop && matches.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="
                  absolute top-full left-0 right-0 mt-1 z-50
                  bg-s1 border border-s5 rounded-xl overflow-hidden
                  shadow-[0_12px_40px_rgba(0,0,0,.5)]
                  max-h-64 overflow-y-auto
                "
              >
                {matches.map(name => {
                  const d = PIB[name];
                  return (
                    <button
                      key={name}
                      onClick={() => handleSelect(name)}
                      className="
                        w-full flex items-center justify-between
                        px-4 py-3 text-left
                        hover:bg-[rgba(255,0,88,.06)]
                        transition-colors cursor-pointer
                        border-b border-[rgba(255,255,255,.03)]
                      "
                    >
                      <span className="font-body text-sm text-white">{name} - {d.uf}</span>
                      <span className="font-display font-bold text-xs text-pk">
                        {formatPibPct(d.pib)} do PIB
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Selected cities */}
        <div className="flex flex-wrap gap-2 mb-4">
          <AnimatePresence>
            {cities.map(city => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="
                  flex items-center gap-2
                  bg-[rgba(255,0,88,.08)] border border-[rgba(255,0,88,.2)]
                  rounded-xl px-3 py-2
                "
              >
                <div>
                  <div className="font-display font-bold text-sm text-white">{city.name}</div>
                  <div className="font-display font-bold text-[10px] text-pk">{formatPibPct(city.pib)} do PIB</div>
                </div>
                <button
                  onClick={() => removeCity(city.name)}
                  className="text-g3 hover:text-pk transition-colors text-lg leading-none cursor-pointer"
                >
                  ×
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Insight */}
        <InsightBox variant="pk" show={cities.length > 0}>
          {topCity && (
            <>
              <strong className="text-white">{topCity.name}</strong>:{' '}
              {formatPibPct(topCity.pib)} do PIB nacional. {pibLabel(topCity.pib)}
            </>
          )}
        </InsightBox>

        {cities.length > 0 && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => goToSlide(5)}
            className="mt-6 font-display font-extrabold text-[14px] tracking-[.12em] uppercase text-white py-3.5 px-10 rounded-[12px] border-none cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #FF1060, #FF0058, #CC0050)',
              boxShadow: '0 4px 28px rgba(255,0,88,.35), 0 0 60px rgba(255,0,88,.1)',
            }}
          >
            Próximo →
          </motion.button>
        )}
      </div>
    </div>
  );
}

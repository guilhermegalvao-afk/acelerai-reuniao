import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState, SelectedCity, Segment, IdkFlags } from '@/types';
import { TOTAL_SLIDES, getPhase } from '@/data/phases';

interface AppStore extends AppState {
  // Navigation
  currentSlide: number;
  timerSec: number;
  xp: number;
  splashShown: Record<string, boolean>;

  // Actions - Navigation
  goToSlide: (n: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  incrementTimer: () => void;

  // Actions - Data
  setField: <K extends keyof AppState>(key: K, value: AppState[K]) => void;
  setSegment: (seg: Segment) => void;
  addCity: (city: SelectedCity) => void;
  removeCity: (name: string) => void;
  toggleMulti: (key: keyof AppState, value: string) => void;
  toggleIdk: (key: keyof IdkFlags) => void;
  addXP: (key: string) => void;
  markSplashShown: (id: string) => void;

  // Computed
  getCurrentPhase: () => ReturnType<typeof getPhase>;
  getProgress: () => number;
  getDiagScore: () => number;
}

const initialState: AppState = {
  seg: null, subseg: null, cities: [],
  mv: null, canal_venda: [], tempo: null,
  fat: 100000, recmix: null, recmix_novos: '', recmix_rec: '',
  func: null, desafio: null, desafio_outro: '',
  timevenda: null, crm: null, mkt_team: null, saz: [],
  hist_artista: null, last_camp: null, conc: null,
  brand: null, nps: null, dif: [], dif_outro: '',
  canal: [], ch1: null, ch1_outro: '',
  chegada: [], chegada_outro: '',
  instaLevel: null, siteLevel: null,
  mid: 15000, leads: 500, conv: 0.05, tick: 3000,
  ltv: null, churn: null, ret: null, tick_rec: null,
  cac: null, cacExact: 0, roas: null, ciclo: 30,
  prox90: [], prox90_outro: '',
  sov: null, metaObj: [], metaObj_outro: '',
  decisor: null,
  uso_acelerai: [], uso_outro: '',
  aq1: null, aq2: null, aq3: null,
  celeb: [], brandC: '#FF0058', company: '', tagline: '',
  castFilter: 'all', invDur: 6,
  idks: { mid: false, leads: false, conv: false, tick: false },
};

const XP_VALUES: Record<string, number> = {
  seg: 5, cities: 5, canal_venda: 3, chegada: 3, fat: 5,
  desafio: 5, mid: 4, leads: 4, conv: 4, tick: 4,
  cac: 4, conc: 3, hist_artista: 3, uso_acelerai: 3,
  metaObj: 3, prox90: 3,
};

export const useAppStore = create<AppStore>()(persist((set, get) => ({
  ...initialState,
  currentSlide: 0,
  timerSec: 0,
  xp: 0,
  splashShown: {},

  goToSlide: (n) => {
    if (n < 0 || n >= TOTAL_SLIDES) return;
    set({ currentSlide: n });
  },

  nextSlide: () => {
    const { currentSlide } = get();
    if (currentSlide < TOTAL_SLIDES - 1) set({ currentSlide: currentSlide + 1 });
  },

  prevSlide: () => {
    const { currentSlide } = get();
    if (currentSlide > 0) set({ currentSlide: currentSlide - 1 });
  },

  incrementTimer: () => set(s => ({ timerSec: s.timerSec + 1 })),

  setField: (key, value) => set({ [key]: value } as Partial<AppStore>),

  setSegment: (seg) => set({ seg, subseg: null }),

  addCity: (city) => set(s => ({
    cities: s.cities.some(c => c.name === city.name) ? s.cities : [...s.cities, city],
  })),

  removeCity: (name) => set(s => ({
    cities: s.cities.filter(c => c.name !== name),
  })),

  toggleMulti: (key, value) => set(s => {
    const arr = (s[key] as string[]) || [];
    return {
      [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value],
    } as Partial<AppStore>;
  }),

  toggleIdk: (key) => set(s => ({
    idks: { ...s.idks, [key]: !s.idks[key] },
  })),

  addXP: (key) => set(s => ({
    xp: s.xp + (XP_VALUES[key] || 2),
  })),

  markSplashShown: (id) => set(s => ({
    splashShown: { ...s.splashShown, [id]: true },
  })),

  getCurrentPhase: () => getPhase(get().currentSlide),

  getProgress: () => get().currentSlide / (TOTAL_SLIDES - 1),

  getDiagScore: () => {
    const s = get();
    let score = 0;
    if (s.seg) score += 15;
    if (s.cities.length) score += 10;
    if (s.fat > 0) score += 10;
    if (!s.idks.leads && s.leads > 0) score += 10;
    if (!s.idks.conv && s.conv > 0) score += 10;
    if (!s.idks.tick && s.tick > 0) score += 10;
    if (s.desafio) score += 8;
    if (s.cac && s.cac !== 'nd') score += 8;
    if (s.metaObj.length) score += 7;
    if (s.prox90.length) score += 7;
    if (s.hist_artista) score += 5;
    return Math.min(score, 100);
  },
}), {
  name: 'acelerai-diagnostico',
  partialize: (state) => ({
    seg: state.seg, subseg: state.subseg, cities: state.cities,
    fat: state.fat, desafio: state.desafio, mid: state.mid,
    leads: state.leads, conv: state.conv, tick: state.tick,
    idks: state.idks, conc: state.conc, hist_artista: state.hist_artista,
    instaLevel: state.instaLevel, metaObj: state.metaObj, decisor: state.decisor,
    celeb: state.celeb, brandC: state.brandC, company: state.company,
    tagline: state.tagline, invDur: state.invDur, currentSlide: state.currentSlide,
    xp: state.xp,
  }),
}));

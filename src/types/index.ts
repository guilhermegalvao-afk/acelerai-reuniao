export interface CityData {
  uf: string;
  pib: number;
  pop: number;
  tier: string;
}

export interface SelectedCity {
  name: string;
  uf: string;
  pib: number;
  tier: string;
}

export interface BenchmarkData {
  cpl: number;
  conv: number;
  cac: number;
  roas: number;
  ciclo: number;
  story_seg: string;
  story_fat_low: string;
  story_fat_mid: string;
  story_fat_high: string;
  story_leads_low?: string;
  story_leads_high?: string;
  story_conv_low?: string;
  story_conv_high?: string;
  story_cac: string;
  story_roas?: string;
  story_conc_sim: string;
  story_conc_nao: string;
  story_insta_fraco?: string;
  story_hist_nunca?: string;
  story_hist_influencer?: string;
  story_desafio_visibilidade: string;
  story_desafio_conversao?: string;
  story_desafio_retencao?: string;
  story_desafio_ticket?: string;
  story_desafio_autoridade?: string;
  src: string;
  [key: string]: string | number | undefined;
}

export interface CaseStudy {
  seg: string;
  result: string;
  desc: string;
}

export interface Artist {
  id: string;
  name: string;
  photo?: string;
  tier: string;
  segments: string[];
  reach: string;
  style: string;
  desc: string;
}

export interface Phase {
  range: [number, number];
  cls: string;
  lbl: string;
  seg: number;
  icon: string;
}

export type Segment =
  | 'Saúde' | 'Beleza' | 'Fitness' | 'Alimentação'
  | 'Varejo' | 'Educação' | 'Imobiliário' | 'Automotivo'
  | 'Financeiro' | 'Tech' | 'Franquias';

export interface IdkFlags {
  mid: boolean;
  leads: boolean;
  conv: boolean;
  tick: boolean;
}

export interface AppState {
  // Diagnostic data
  seg: Segment | null;
  subseg: string | null;
  cities: SelectedCity[];
  mv: string | null;
  canal_venda: string[];
  tempo: string | null;
  fat: number;
  recmix: string | null;
  recmix_novos: string;
  recmix_rec: string;
  func: string | null;
  desafio: string | null;
  desafio_outro: string;
  timevenda: string | null;
  crm: string | null;
  mkt_team: string | null;
  saz: string[];
  hist_artista: string | null;
  last_camp: string | null;
  conc: string | null;
  brand: string | null;
  nps: string | null;
  dif: string[];
  dif_outro: string;
  canal: string[];
  ch1: string | null;
  ch1_outro: string;
  chegada: string[];
  chegada_outro: string;
  instaLevel: string | null;
  siteLevel: string | null;

  // Metrics
  mid: number;
  leads: number;
  conv: number;
  tick: number;
  ltv: string | null;
  churn: string | null;
  ret: string | null;
  tick_rec: string | null;
  cac: string | null;
  cacExact: number;
  roas: string | null;
  ciclo: number;
  idks: IdkFlags;

  // Goals
  prox90: string[];
  prox90_outro: string;
  sov: string | null;
  metaObj: string[];
  metaObj_outro: string;
  decisor: string | null;
  uso_acelerai: string[];
  uso_outro: string;

  // Alignment
  aq1: string | null;
  aq2: string | null;
  aq3: string | null;

  // Casting & Branding
  celeb: string[];
  brandC: string;
  company: string;
  tagline: string;
  castFilter: string;
  invDur: number;
}

export type SlideLayout = 'center' | 'split' | 'wide' | 'question';
export type SlideBg = 'default' | 'reveal' | 'solution' | 'close';

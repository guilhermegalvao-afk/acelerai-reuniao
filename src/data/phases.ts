import type { Phase } from '@/types';

export const PHASES: Phase[] = [
  { range: [0, 2], cls: 'ph0', lbl: 'Intro', seg: 0, icon: '🚀' },
  { range: [3, 12], cls: 'ph1', lbl: 'Diagnóstico', seg: 1, icon: '🔍' },
  { range: [13, 18], cls: 'ph2', lbl: 'Revelação', seg: 2, icon: '📊' },
  { range: [19, 21], cls: 'ph3', lbl: 'Solução', seg: 3, icon: '🏆' },
  { range: [22, 27], cls: 'ph4', lbl: 'Fechamento', seg: 4, icon: '🎯' },
];

export const PAGE_IDS = [
  's00', 's01', 's02', 's03', 's04', 's05', 's06', 's07',
  's08', 's09', 's11', 's12', 's13', 's14', 's15', 's16',
  's18', 's19', 's19b', 's20', 's21', 's23', 's24', 's25',
  's26', 's27', 's28', 's29',
];

export const TOTAL_SLIDES = PAGE_IDS.length;

export const DIAG_SLIDES = ['s03', 's04', 's05', 's06', 's07', 's08', 's09', 's11', 's12', 's13'];

export const PHASE_SPLASHES: Record<string, { icon: string; label: string; title: string; sub: string }> = {
  s03: {
    icon: '🔍',
    label: 'Fase 1 · Diagnóstico',
    title: 'Vamos conhecer\nseu negócio.',
    sub: '11 perguntas. Cada resposta desbloqueia um insight do seu mercado.',
  },
  s14: {
    icon: '📊',
    label: 'Análise completa',
    title: 'O que os\ndados mostram.',
    sub: 'Construído com os números que você forneceu agora.',
  },
  s20: {
    icon: '🏆',
    label: 'Fase 3 · Solução',
    title: 'Quem já usou.\nO que aconteceu.',
    sub: 'Cases reais do seu segmento.',
  },
  s24: {
    icon: '🚀',
    label: 'Fase 4 · Fechamento',
    title: 'A oportunidade\nestá aqui.',
    sub: 'Vamos construir o plano juntos.',
  },
};

export const SUBSEG: Record<string, string[]> = {
  Saúde: ['Clínica Geral', 'Odontologia', 'Estética', 'Oftalmologia', 'Dermatologia', 'Psicologia', 'Fisioterapia', 'Nutrição', 'Hospital', 'Laboratório', 'Outro'],
  Beleza: ['Salão', 'Barbearia', 'Studio Estética', 'Nail Designer', 'Micropigmentação', 'Spa', 'Outro'],
  Fitness: ['Academia', 'Studio Pilates', 'CrossFit', 'Studio Funcional', 'Personal', 'Outro'],
  Alimentação: ['Restaurante', 'Fast Food', 'Delivery', 'Cafeteria', 'Padaria', 'Bar', 'Food Truck', 'Outro'],
  Varejo: ['Moda', 'Eletro', 'Móveis', 'Materiais', 'Pet', 'Ótica', 'Joias', 'Outro'],
  Educação: ['Escola', 'Faculdade', 'Curso Livre', 'Idiomas', 'Concursos', 'Outro'],
  Imobiliário: ['Construtora', 'Imobiliária', 'Corretor', 'Loteamento', 'Outro'],
  Automotivo: ['Concessionária', 'Revenda', 'Oficina', 'Locadora', 'Outro'],
  Financeiro: ['Correspondente', 'Fintech', 'Corretora', 'Consórcio', 'Assessoria', 'Outro'],
  Tech: ['SaaS', 'E-commerce', 'App', 'Agência Digital', 'Outro'],
  Franquias: ['Alimentação', 'Serviços', 'Educação', 'Saúde', 'Outro'],
};

export function getPhase(slideIndex: number): Phase {
  return PHASES.find(p => slideIndex >= p.range[0] && slideIndex <= p.range[1]) || PHASES[0];
}

import type { CaseStudy } from '@/types';

export const CASES: Record<string, CaseStudy[]> = {
  Saúde: [
    { seg: '🏥 Saúde · Clínica Estética SP', result: '+312% leads qualificados', desc: 'Clínica de estética em SP triplicou os leads em 60 dias de campanha com artista nacional. CPL caiu 41% no período.' },
    { seg: '🏥 Saúde · Clínica Odonto RJ', result: 'Agenda cheia em 45 dias', desc: 'Clínica odontológica no Rio passou a ter fila de espera pela primeira vez.' },
    { seg: '🏥 Saúde · Clínica Estética MG', result: 'Brand recall +3x', desc: 'Reconhecimento da marca triplicou em pesquisa com pacientes após 90 dias.' },
  ],
  Beleza: [
    { seg: '💅 Beleza · Salão SP', result: 'Fila de agendamento', desc: 'Salão em São Paulo passou a ter agenda lotada para semanas à frente após campanha com artista.' },
    { seg: '💅 Beleza · Studio SP', result: 'Presença digital multiplicada', desc: 'Studio de estética viu crescimento orgânico no Instagram de 180% em 60 dias.' },
  ],
  Fitness: [
    { seg: '💪 Fitness · Academia MG', result: 'Praça dominada', desc: 'Academia boutique em BH tornou-se top of mind da categoria no bairro.' },
    { seg: '💪 Fitness · Studio SP', result: 'Marca reconhecida na cidade', desc: 'Studio de pilates virou referência visual em sua cidade.' },
  ],
  Alimentação: [
    { seg: '🍕 Alimentação · Restaurante SP', result: 'Movimento recorrente', desc: 'Restaurante viu crescimento no movimento de clientes que chegavam citando o artista.' },
    { seg: '🍕 Alimentação · Rede de Lanches RS', result: 'Reconhecimento regional', desc: 'Rede de lanches no Sul passou a ser identificada imediatamente em sua região.' },
  ],
  Varejo: [
    { seg: '🛒 Varejo · Rede RS', result: 'Marca reconhecida na praça', desc: 'Rede de varejo no Sul passou a ser identificada imediatamente pelo público.' },
    { seg: '🛒 Varejo · Loja SP', result: 'Autoridade de categoria', desc: 'Loja especializada em SP tornou-se referência no segmento.' },
  ],
  Educação: [
    { seg: '📚 Educação · Escola SP', result: 'Matrículas acima da meta', desc: 'Escola em SP superou meta de matrículas no período de campanha.' },
    { seg: '📚 Educação · Curso Online BR', result: 'Autoridade no nicho', desc: 'Plataforma de cursos tornou-se referência em seu segmento.' },
  ],
  Imobiliário: [
    { seg: '🏠 Imobiliário · Construtora SP', result: 'Autoridade de marca', desc: 'Construtora em SP passou a ser a primeira lembrada na categoria.' },
    { seg: '🏠 Imobiliário · Imobiliária RJ', result: 'Reconhecimento de corretor', desc: 'Imobiliária no RJ com crescimento de autoridade da marca.' },
  ],
  Automotivo: [
    { seg: '🚗 Automotivo · Concessionária MG', result: 'Referência regional', desc: 'Concessionária em MG tornou-se top of mind na praça.' },
    { seg: '🚗 Automotivo · Revenda SP', result: 'Autoridade percebida', desc: 'Revenda em SP percebeu aumento no ticket médio das vendas.' },
  ],
  Financeiro: [
    { seg: '💰 Financeiro · Correspondente SP', result: 'Confiança convertida', desc: 'Correspondente bancário em SP reduziu objeções no fechamento.' },
    { seg: '💰 Financeiro · Fintech BR', result: 'Credibilidade ampliada', desc: 'Fintech nacional aumentou taxa de cadastro após campanha.' },
  ],
  DEFAULT: [
    { seg: '✅ Aceleraí · Cliente Ativo', result: 'Autoridade em 60 dias', desc: 'Empresa tornou-se referência visual na categoria em sua cidade.' },
    { seg: '✅ Aceleraí · Cliente Ativo', result: 'Marca reconhecida na praça', desc: 'Reconhecimento de marca cresceu expressivamente nos primeiros 90 dias.' },
    { seg: '✅ Aceleraí · Cliente Ativo', result: 'Presença consolidada', desc: 'Empresa passou a ser identificada imediatamente pelo público local.' },
  ],
};

export function getCases(segment: string | null): CaseStudy[] {
  return CASES[segment || 'DEFAULT'] || CASES['DEFAULT'];
}

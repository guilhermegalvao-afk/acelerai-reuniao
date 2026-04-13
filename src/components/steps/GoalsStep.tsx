import { DiagStep } from './DiagStep';

export function GoalsStep() {
  return (
    <DiagStep
      tag="Diagnóstico · Objetivo"
      title="Objetivo nos" accent="próximos 90 dias?"
      subtitle="Pode selecionar mais de um."
      stateKey="metaObj"
      multi
      options={[
        { label: 'Reconhecimento', value: 'reconhecimento', icon: '🎯' },
        { label: 'Ticket médio', value: 'ticket', icon: '💰' },
        { label: 'Novos clientes', value: 'novosclientes', icon: '📥' },
        { label: 'Retenção', value: 'retencao', icon: '🔒' },
        { label: 'Expansão', value: 'expansao', icon: '🌎' },
        { label: 'Autoridade', value: 'autoridade', icon: '🏆' },
      ]}
      nextStep={12}
    />
  );
}

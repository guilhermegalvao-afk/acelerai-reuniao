import { DiagStep } from './DiagStep';

export function DecisionStep() {
  return (
    <DiagStep
      tag="Diagnóstico · Decisor"
      title="Quem decide" accent="a contratação?"
      stateKey="decisor"
      options={[
        { label: 'Eu decido sozinho', value: 'eu' },
        { label: 'Eu + sócio(s)', value: 'socios' },
        { label: 'Preciso de aprovação', value: 'aprovacao' },
        { label: 'Conselho / diretoria', value: 'conselho' },
      ]}
      nextStep={13}
    />
  );
}

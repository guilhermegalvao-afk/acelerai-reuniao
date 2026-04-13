import { DiagStep } from './DiagStep';

export function InstagramStep() {
  return (
    <DiagStep
      tag="Diagnóstico · Instagram"
      title="Como está o" accent="seu Instagram?"
      stateKey="instaLevel"
      options={[
        { label: 'Não tenho', value: 'nao', icon: '❌' },
        { label: 'Fraco / básico', value: 'fraco', icon: '😐' },
        { label: 'Bom', value: 'bom', icon: '👍' },
        { label: 'Forte / profissional', value: 'forte', icon: '🔥' },
      ]}
      nextStep={11}
    />
  );
}

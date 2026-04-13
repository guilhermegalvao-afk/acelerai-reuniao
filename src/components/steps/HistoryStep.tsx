import { DiagStep } from './DiagStep';

export function HistoryStep() {
  return (
    <DiagStep
      tag="Diagnóstico · Histórico"
      title="Já usou algum tipo" accent="de artista?"
      stateKey="hist_artista"
      options={[
        { label: 'Nunca', value: 'nunca' },
        { label: 'Microinfluenciador', value: 'micro' },
        { label: 'Influenciador digital', value: 'influencer' },
        { label: 'Celebridade', value: 'celebridade' },
      ]}
      nextStep={10}
    />
  );
}

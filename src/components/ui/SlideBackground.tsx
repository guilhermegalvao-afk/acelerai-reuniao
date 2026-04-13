type Variant = 'default' | 'reveal' | 'solution' | 'close';

const classes: Record<Variant, string> = {
  default: 'slide-bg-default',
  reveal: 'slide-bg-reveal',
  solution: 'slide-bg-solution',
  close: 'slide-bg-close',
};

interface Props {
  variant?: Variant;
  showBar?: boolean;
}

export function SlideBackground({ variant = 'default', showBar = true }: Props) {
  return (
    <>
      <div className={`slide-bg ${classes[variant]}`} />
      {showBar && <div className="pk-bar" />}
    </>
  );
}

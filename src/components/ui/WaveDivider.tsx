import { cn } from '../../utils/cn';

interface WaveDividerProps {
  color?: string;
  flip?: boolean;
  variant?: 'smooth' | 'choppy' | 'double';
  className?: string;
}

export const WaveDivider = ({
  color = 'fill-cloud',
  flip = false,
  variant = 'smooth',
  className,
}: WaveDividerProps) => {
  const waves = {
    smooth: (
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={cn('w-full h-16 md:h-24', color, className)}
        style={{ transform: flip ? 'scaleY(-1)' : 'none' }}
      >
        <path d="M0,64 C288,120 576,0 864,64 C1152,128 1440,32 1440,32 L1440,120 L0,120 Z" />
      </svg>
    ),
    choppy: (
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={cn('w-full h-16 md:h-24', color, className)}
        style={{ transform: flip ? 'scaleY(-1)' : 'none' }}
      >
        <path d="M0,32 L60,48 L120,32 L180,64 L240,32 L300,80 L360,48 L420,96 L480,64 L540,80 L600,32 L660,64 L720,48 L780,80 L840,32 L900,64 L960,48 L1020,96 L1080,64 L1140,48 L1200,80 L1260,32 L1320,64 L1380,48 L1440,64 L1440,120 L0,120 Z" />
      </svg>
    ),
    double: (
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={cn('w-full h-16 md:h-24', color, className)}
        style={{ transform: flip ? 'scaleY(-1)' : 'none' }}
      >
        <path
          d="M0,96 C360,32 720,96 1080,32 C1260,0 1380,32 1440,64 L1440,120 L0,120 Z"
          opacity="0.5"
        />
        <path d="M0,64 C288,120 576,32 864,96 C1152,160 1440,64 1440,64 L1440,120 L0,120 Z" />
      </svg>
    ),
  };

  return waves[variant];
};

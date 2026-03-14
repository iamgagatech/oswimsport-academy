import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  theme?: 'light' | 'dark';
  className?: string;
  showWave?: boolean;
}

export const SectionHeading = ({
  label,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className,
  showWave = true,
}: SectionHeadingProps) => {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  const themeClasses = {
    light: {
      label: 'text-amber',
      title: 'text-ocean',
      subtitle: 'text-slate',
      wave: 'bg-cyan',
    },
    dark: {
      label: 'text-cyan-light',
      title: 'text-white',
      subtitle: 'text-white/80',
      wave: 'bg-amber',
    },
  };

  return (
    <div className={cn('flex flex-col gap-3 mb-12', alignClasses[align], className)}>
      {label && (
        <span
          className={cn(
            'font-caveat text-xl md:text-2xl',
            themeClasses[theme].label
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          'font-outfit font-bold text-h2 leading-tight',
          themeClasses[theme].title
        )}
      >
        {title}
      </h2>
      {showWave && (
        <div
          className={cn(
            'w-24 h-1 rounded-full',
            themeClasses[theme].wave,
            align === 'center' && 'mx-auto',
            align === 'right' && 'ml-auto'
          )}
        />
      )}
      {subtitle && (
        <p
          className={cn(
            'text-body max-w-2xl',
            themeClasses[theme].subtitle,
            align === 'center' && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

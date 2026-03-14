import { cn } from '../../utils/cn';

interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'amber' | 'success' | 'outline';
  size?: 'sm' | 'md';
  children: React.ReactNode;
  className?: string;
}

export const Badge = ({
  variant = 'primary',
  size = 'sm',
  children,
  className,
}: BadgeProps) => {
  const variants = {
    primary: 'bg-cyan text-white',
    secondary: 'bg-ocean text-white',
    amber: 'bg-amber text-white',
    success: 'bg-success text-white',
    outline: 'border border-cyan text-cyan bg-transparent',
  };

  const sizes = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-outfit font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
};

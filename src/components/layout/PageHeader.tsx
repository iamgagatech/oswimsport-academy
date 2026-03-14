import { Link } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';
import { cn } from '../../utils/cn';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  heroImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  className?: string;
}

export const PageHeader = ({
  title,
  subtitle,
  heroImage = '/images/hero/hero-pool.jpg',
  breadcrumbs = [],
  className,
}: PageHeaderProps) => {
  return (
    <div
      className={cn(
        'relative min-h-[40vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden',
        className
      )}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-kenBurns"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/90 via-ocean/60 to-ocean-dark/40" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center py-20 md:py-28">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center justify-center gap-2 mb-6 text-sm text-white/70">
            <Link
              to="/"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <FiHome className="w-4 h-4" />
              <span>Home</span>
            </Link>
            {breadcrumbs.map((item, index) => (
              <span key={index} className="flex items-center gap-2">
                <FiChevronRight className="w-4 h-4 text-white/50" />
                {item.href ? (
                  <Link
                    to={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Title */}
        <h1 className="font-outfit font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4 animate-fadeUp">
          {title}
        </h1>

        {/* Divider */}
        <div className="w-24 h-1 bg-amber mx-auto mb-4" />

        {/* Subtitle */}
        {subtitle && (
          <p className="font-inter text-lg md:text-xl text-white/80 max-w-2xl mx-auto animate-fadeUp animation-delay-200">
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-16 fill-white"
        >
          <path d="M0,64 C288,100 576,20 864,64 C1152,108 1440,40 1440,40 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </div>
  );
};

import { Link } from 'react-router-dom';
import { FiCheck, FiArrowRight, FiClock } from 'react-icons/fi';
import { Program } from '../../types';
import { PlaceholderImg } from '../ui/PlaceholderImg';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';

interface ProgramCardProps {
  program: Program;
  className?: string;
  onLearnMore?: () => void;
}

export const ProgramCard = ({
  program,
  className,
  onLearnMore,
}: ProgramCardProps) => {
  const getBadgeVariant = (badge: string) => {
    switch (badge.toLowerCase()) {
      case 'most popular':
      case 'popular':
        return 'amber';
      case 'premium':
      case 'best results':
        return 'secondary';
      case 'for kids':
      case 'kids':
      case 'teens':
        return 'primary';
      case 'fitness':
      case 'low impact':
        return 'success';
      default:
        return 'outline';
    }
  };

  return (
    <div
      className={cn(
        'group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border-b-4 border-transparent hover:border-cyan',
        className
      )}
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <PlaceholderImg
          src={program.image}
          alt={program.name}
          aspectRatio="aspect-[16/10]"
          className="transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        {program.badges.length > 0 && (
          <div className="absolute top-3 right-3 flex flex-wrap gap-2 justify-end">
            {program.badges.slice(0, 2).map((badge, index) => (
              <Badge key={index} variant={getBadgeVariant(badge)} size="sm">
                {badge}
              </Badge>
            ))}
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-ocean/0 group-hover:bg-ocean/20 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="font-outfit text-xl font-bold text-ocean mb-2 group-hover:text-cyan transition-colors">
          {program.name}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs bg-wave text-ocean rounded-full px-3 py-1 inline-flex items-center">
            {program.ageGroup}
          </span>
          <span className="text-xs bg-cloud text-slate rounded-full px-3 py-1 inline-flex items-center">
            {program.level}
          </span>
        </div>

        {/* Description */}
        <p className="text-slate text-sm mb-4 line-clamp-3">
          {program.shortDescription}
        </p>

        {/* Duration */}
        <div className="flex items-center gap-2 text-cyan text-sm font-medium mb-4">
          <FiClock className="w-4 h-4" />
          <span>{program.sessionsRange}</span>
        </div>

        {/* Features (first 3) */}
        <ul className="space-y-2 mb-5">
          {program.features.slice(0, 3).map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-charcoal-light"
            >
              <FiCheck className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onLearnMore}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-cyan text-cyan rounded-full font-outfit font-semibold text-sm hover:bg-cyan hover:text-white transition-all duration-300"
          >
            Learn More
            <FiArrowRight className="w-4 h-4" />
          </button>
          <Link
            to="/schedule"
            className="flex-1 text-center text-amber hover:text-amber-dark font-outfit font-semibold text-sm py-2.5 transition-colors"
          >
            Book This Program →
          </Link>
        </div>
      </div>
    </div>
  );
};

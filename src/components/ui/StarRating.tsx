import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { cn } from '../../utils/cn';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  className?: string;
}

export const StarRating = ({
  rating,
  maxRating = 5,
  size = 'md',
  showValue = false,
  className,
}: StarRatingProps) => {
  const sizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < maxRating; i++) {
      if (i < fullStars) {
        stars.push(
          <FaStar key={i} className="text-amber" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <FaStarHalfAlt key={i} className="text-amber" />
        );
      } else {
        stars.push(
          <FaRegStar key={i} className="text-amber/40" />
        );
      }
    }

    return stars;
  };

  return (
    <div className={cn('flex items-center gap-1', sizes[size], className)}>
      <div className="flex gap-0.5">{renderStars()}</div>
      {showValue && (
        <span className="ml-1 font-outfit font-semibold text-charcoal">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

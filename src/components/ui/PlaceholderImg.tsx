import { useState } from 'react';
import { cn } from '../../utils/cn';

interface PlaceholderImgProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain' | 'fill';
  placeholderColor?: string;
}

export const PlaceholderImg = ({
  src,
  alt,
  className,
  aspectRatio = 'aspect-video',
  objectFit = 'cover',
  placeholderColor = 'bg-gradient-to-br from-cyan/20 to-ocean/20',
}: PlaceholderImgProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const objectFitClasses = {
    cover: 'object-cover',
    contain: 'object-contain',
    fill: 'object-fill',
  };

  if (hasError) {
    return (
      <div
        className={cn(
          'relative overflow-hidden',
          aspectRatio,
          placeholderColor,
          'flex items-center justify-center',
          className
        )}
      >
        <div className="text-center p-4">
          <svg
            className="w-12 h-12 mx-auto text-ocean/40 mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-sm text-ocean/60 font-outfit">{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden', aspectRatio, className)}>
      {/* Placeholder */}
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-500',
          placeholderColor,
          isLoaded ? 'opacity-0' : 'opacity-100'
        )}
      >
        <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      {/* Actual Image */}
      <img
        src={src}
        alt={alt}
        className={cn(
          'absolute inset-0 w-full h-full transition-opacity duration-500',
          objectFitClasses[objectFit],
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        loading="lazy"
      />
    </div>
  );
};

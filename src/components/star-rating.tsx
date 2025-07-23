import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function StarRating({ rating, totalStars = 5, className, size = 'md' }: StarRatingProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {Array.from({ length: totalStars }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            sizeClasses[size],
            rating > index ? 'text-primary fill-primary' : 'text-muted-foreground/30'
          )}
          aria-hidden="true"
        />
      ))}
      <span className="sr-only">Rating: {rating} out of {totalStars} stars</span>
    </div>
  );
}

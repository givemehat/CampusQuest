import { useId, useState, type KeyboardEvent } from 'react';

export type StarRatingSize = 'sm' | 'md' | 'lg';

export interface StarRatingProps {
  value: number;
  onChange?: (rating: number) => void;
  readOnly?: boolean;
  size?: StarRatingSize;
  showValue?: boolean;
  className?: string;
  ariaLabel?: string;
}

const MAX_STARS = 5;

const SIZE_PX: Record<StarRatingSize, number> = {
  sm: 16,
  md: 24,
  lg: 32,
};

const TOUCH_TARGET_CLASS: Record<StarRatingSize, string> = {
  sm: 'min-h-7 min-w-7 p-1',
  md: 'min-h-9 min-w-9 p-1.5',
  lg: 'min-h-11 min-w-11 p-1.5',
};

// 16x16 stepped 8-bit star polygon on an integer pixel grid
const PIXEL_STAR_POINTS =
  '7,1 9,1 9,4 10,4 10,5 15,5 15,7 13,7 13,9 11,9 11,11 12,11 12,14 10,14 10,13 9,13 9,12 7,12 7,13 6,13 6,14 4,14 4,11 5,11 5,9 3,9 3,7 1,7 1,5 6,5 6,4 7,4';

function clampRating(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(MAX_STARS, Math.max(0, value));
}

interface PixelStarProps {
  fillFraction: number;
  sizePx: number;
  clipId: string;
}

function PixelStar({ fillFraction, sizePx, clipId }: PixelStarProps) {
  const clampedFill = Math.min(1, Math.max(0, fillFraction));

  return (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="block shrink-0"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width={16 * clampedFill} height="16" />
        </clipPath>
      </defs>
      <polygon
        points={PIXEL_STAR_POINTS}
        fill="color-mix(in srgb, var(--muted) 22%, transparent)"
        stroke="var(--pixel)"
        strokeWidth="1"
      />
      {clampedFill > 0 && (
        <polygon
          points={PIXEL_STAR_POINTS}
          fill="var(--sunlight, var(--gold-xp))"
          stroke="var(--pixel)"
          strokeWidth="1"
          clipPath={`url(#${clipId})`}
        />
      )}
    </svg>
  );
}

export function StarRating({
  value,
  onChange,
  readOnly = false,
  size = 'md',
  showValue = false,
  className,
  ariaLabel,
}: StarRatingProps) {
  const baseId = useId();
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const clampedValue = clampRating(value);
  const activeValue = !readOnly && hoverRating !== null ? hoverRating : clampedValue;
  const sizePx = SIZE_PX[size];

  const handleSelect = (rating: number) => {
    if (readOnly) {
      return;
    }
    onChange?.(rating);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, star: number) => {
    if (readOnly) {
      return;
    }

    let nextRating: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      nextRating = Math.min(MAX_STARS, (clampedValue > 0 ? Math.round(clampedValue) : star) + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      nextRating = Math.max(1, (clampedValue > 0 ? Math.round(clampedValue) : star) - 1);
    } else if (event.key === 'Home') {
      nextRating = 1;
    } else if (event.key === 'End') {
      nextRating = MAX_STARS;
    }

    if (nextRating !== null) {
      event.preventDefault();
      onChange?.(nextRating);
      const container = event.currentTarget.closest('[role="radiogroup"]');
      const nextButton =
        container?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[nextRating - 1];
      nextButton?.focus();
    }
  };

  if (readOnly) {
    const formatted = Number.isInteger(clampedValue)
      ? String(clampedValue)
      : clampedValue.toFixed(1);
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? `Rated ${formatted} out of ${MAX_STARS} stars`}
        className={['inline-flex items-center gap-1', className].filter(Boolean).join(' ')}
      >
        {Array.from({ length: MAX_STARS }, (_, index) => {
          const fillFraction = Math.min(1, Math.max(0, clampedValue - index));
          return (
            <PixelStar
              key={index}
              fillFraction={fillFraction}
              sizePx={sizePx}
              clipId={`${baseId}-ro-${index}`}
            />
          );
        })}
        {showValue && (
          <span className="ml-1.5 font-pixel text-xs text-gold-xp" aria-hidden="true">
            {formatted}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel ?? 'Rating'}
      onMouseLeave={() => setHoverRating(null)}
      className={['inline-flex items-center gap-0.5', className].filter(Boolean).join(' ')}
    >
      {Array.from({ length: MAX_STARS }, (_, index) => {
        const star = index + 1;
        const isChecked = Math.round(clampedValue) === star;
        const fillFraction = activeValue >= star ? 1 : 0;

        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={isChecked}
            aria-label={`Rate ${star} out of ${MAX_STARS} stars`}
            onMouseEnter={() => setHoverRating(star)}
            onClick={() => handleSelect(star)}
            onKeyDown={(event) => handleKeyDown(event, star)}
            className={[
              'inline-flex cursor-pointer items-center justify-center rounded-none border-0 bg-transparent transition-transform hover:scale-110 active:scale-95',
              TOUCH_TARGET_CLASS[size],
            ].join(' ')}
          >
            <PixelStar
              fillFraction={fillFraction}
              sizePx={sizePx}
              clipId={`${baseId}-rw-${index}`}
            />
          </button>
        );
      })}
      {showValue && (
        <span className="ml-1.5 font-pixel text-xs text-gold-xp" aria-hidden="true">
          {activeValue}/{MAX_STARS}
        </span>
      )}
    </div>
  );
}

export default StarRating;

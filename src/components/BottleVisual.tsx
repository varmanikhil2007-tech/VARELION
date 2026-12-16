import { useState } from 'react';
import { BOTTLE_IMAGE_DIMENSIONS, BOTTLE_IMAGE_VARIANTS } from '../assets/images';
import { VarelionCrest } from './VarelionCrest';

interface BottleVisualProps {
  src: string;
  alt: string;
  title: string;
  edition?: string;
  aspectClass?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}

const DEFAULT_SIZES = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 440px';
const PRIORITY_SIZES = '(max-width: 1024px) 92vw, 520px';

/**
 * Studio bottle photography container serving responsive AVIF and WebP sources
 * with compressed progressive JPEG fallback, explicit aspect dimensions for zero CLS,
 * and priority/lazy resource hints.
 */
export function BottleVisual({
  src,
  alt,
  title,
  edition,
  aspectClass = 'aspect-[3/4]',
  imgClassName = '',
  sizes,
  priority = false,
  decorative = false,
}: BottleVisualProps) {
  const [hasError, setHasError] = useState(false);
  const variants = BOTTLE_IMAGE_VARIANTS[src];
  const resolvedSizes = sizes ?? (priority ? PRIORITY_SIZES : DEFAULT_SIZES);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#080808] ${aspectClass}`}
    >
      {!hasError ? (
        <>
          <picture className="block h-full w-full">
            {variants && (
              <>
                <source
                  type="image/avif"
                  srcSet={`${variants.avif480} 480w, ${variants.avif896} 896w`}
                  sizes={resolvedSizes}
                />
                <source
                  type="image/webp"
                  srcSet={`${variants.webp480} 480w, ${variants.webp896} 896w`}
                  sizes={resolvedSizes}
                />
              </>
            )}
            <img
              src={variants ? variants.jpg896 : src}
              alt={decorative ? '' : alt}
              aria-hidden={decorative ? true : undefined}
              width={BOTTLE_IMAGE_DIMENSIONS.width}
              height={BOTTLE_IMAGE_DIMENSIONS.height}
              sizes={resolvedSizes}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : 'low'}
              onError={() => setHasError(true)}
              className={`h-full w-full object-cover object-center transition-transform duration-700 ease-out ${imgClassName}`}
            />
          </picture>
          {/* Subtle obsidian edge vignette so studio plinth integrates smoothly */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-[#080808]/20"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center border border-[#C5A05B]/20 bg-gradient-to-b from-[#141414] via-[#0B0B0B] to-[#080808] p-8 text-center">
          <VarelionCrest size={52} className="mb-5 opacity-90" />
          <p className="font-serif text-xl tracking-[0.14em] text-[#EEE9DC]">
            {title}
          </p>
          {edition && (
            <p className="mt-2 text-xs tracking-[0.2em] text-[#C5A05B] uppercase">
              {edition}
            </p>
          )}
          <div className="mt-6 h-px w-12 bg-[#C5A05B]/40" aria-hidden="true" />
          <p className="mt-4 text-xs text-[#EEE9DC]/55">
            Official Vessel Photography Placeholder
          </p>
        </div>
      )}
    </div>
  );
}

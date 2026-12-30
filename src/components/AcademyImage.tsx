import { useState } from 'react';

interface AcademyImageProps {
  src: string;
  alt: string;
  className?: string;
  slotLabel?: string;
  isIllustrative?: boolean;
  hideBadge?: boolean;
}

/**
 * Renders an image when `src` is provided and loads successfully.
 * When `isIllustrative` is true, renders a discreet bottom-left badge clearly identifying
 * the image as generic illustrative prototype imagery rather than an official PMA photograph.
 * When `src` is empty or fails to load, displays a refined neutral maritime placeholder
 * preserving the exact container dimensions so layouts never shift.
 */
export function AcademyImage({
  src,
  alt,
  className = '',
  slotLabel,
  isIllustrative = false,
  hideBadge = false,
}: AcademyImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#071E44] via-[#0B2D63] to-[#0F477A] text-light-on-primary-container p-6 text-center overflow-hidden ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-45deg, #FFFFFF 0px, #FFFFFF 1px, transparent 1px, transparent 14px)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-2 max-w-sm">
          <span
            className="material-symbols-outlined text-4xl text-academy-gold"
            aria-hidden="true"
          >
            anchor
          </span>
          {slotLabel && (
            <span className="font-label text-[11px] uppercase tracking-[0.14em] text-academy-gold-soft">
              {slotLabel}
            </span>
          )}
          <span className="font-headline text-sm text-white/95 leading-snug">{alt}</span>
          <span className="font-body text-[11px] text-white/65">
            Editable placeholder — awaiting authorized PMA media
          </span>
        </div>
      </div>
    );
  }

  if (isIllustrative && !hideBadge) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
        <span
          className="pointer-events-none absolute bottom-2 left-2 z-10 px-2 py-0.5 rounded-sm bg-[#071E44]/80 text-white/90 text-[10px] font-label tracking-wide backdrop-blur-xs border border-white/15"
        >
          Illustrative image — not an official PMA photo
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

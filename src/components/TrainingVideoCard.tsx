import { useState } from 'react';

export interface TrainingVideoCardProps {
  title: string;
  categoryLabel: string;
  description: string;
  youtubeId: string;
  posterUrl?: string;
  compact?: boolean;
}

/**
 * Click-to-play responsive video card using privacy-enhanced YouTube embeds.
 * No raw YouTube URLs are displayed in the UI.
 */
export function TrainingVideoCard({
  title,
  categoryLabel,
  description,
  youtubeId,
  posterUrl,
  compact = false,
}: TrainingVideoCardProps) {
  const [playing, setPlaying] = useState(false);
  const thumbnailSrc = posterUrl || `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  return (
    <article className="bg-white border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-xs transition-all duration-300 hover:border-light-primary hover:shadow-md">
      <div className="relative aspect-video w-full bg-[#071E44] overflow-hidden">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${title} video`}
            className="group relative w-full h-full block cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-academy-gold"
          >
            <img
              src={thumbnailSrc}
              alt={`${title} preview`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071E44]/80 via-[#071E44]/25 to-transparent transition-colors group-hover:via-[#071E44]/15" />
            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-sm bg-[#071E44]/85 text-academy-gold-soft font-mono text-[10px] uppercase tracking-wider border border-white/15">
              {categoryLabel}
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-cta-crimson group-hover:bg-cta-crimson-hover text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                <span className="material-symbols-outlined text-4xl ml-0.5" aria-hidden="true">
                  play_arrow
                </span>
              </span>
            </span>
          </button>
        )}
      </div>

      {!compact && (
        <div className="p-gutter-md flex flex-col gap-1.5 flex-1">
          <h3 className="font-headline text-title-md text-light-primary-container leading-snug">
            {title}
          </h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">{description}</p>
        </div>
      )}
    </article>
  );
}

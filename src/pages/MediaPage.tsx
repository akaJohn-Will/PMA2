import { useMemo, useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { PreFooterCta } from '../components/PreFooterCta';
import { ScrollReveal } from '../components/ScrollReveal';
import { useSiteData } from '../context/SiteDataContext';
import { AppDestination, MEDIA_CATEGORIES, MediaCategory } from '../data/pmaData';
import { sanitizeUrl } from '../lib/firebase';

interface MediaPageProps {
  onNavigate: (to: AppDestination, sectionId?: string) => void;
}

type FilterValue = 'All' | MediaCategory;

export function MediaPage({ onNavigate }: MediaPageProps) {
  const { mediaAlbums, isAdmin } = useSiteData();
  const [filter, setFilter] = useState<FilterValue>('All');

  const publishedAlbums = useMemo(
    () => (isAdmin ? mediaAlbums : mediaAlbums.filter((a) => a.published)),
    [mediaAlbums, isAdmin]
  );

  const visibleAlbums = useMemo(() => {
    if (filter === 'All') return publishedAlbums;
    return publishedAlbums.filter((a) => a.category === filter);
  }, [publishedAlbums, filter]);

  return (
    <div>
      <section className="bg-light-primary text-light-on-primary py-section-lg border-b-4 border-academy-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Media' }]} onNavigate={onNavigate} />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-3xl">
              <h1 className="font-headline text-display-md text-light-on-primary">
                Media Centre &amp; Albums
              </h1>
              <p className="font-body text-body-lg text-light-on-primary-container">
                Explore Pakistan Marine Academy photo and video albums organized by Cadet Batches,
                Passing-Out Ceremonies, Life at PMA, Cadet Houses, Training &amp; Academics,
                Shipboard Training, Sports &amp; Athletics, and Official Events.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="px-4 py-2 rounded-sm border border-academy-gold/70 text-academy-gold-soft hover:bg-academy-gold hover:text-light-primary font-label text-label-md transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                photo_library
              </span>
              <span>Manage Albums</span>
            </button>
          </div>
        </div>
      </section>

      <ScrollReveal>
        <section className="py-section-lg bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-4 border-b border-light-outline-variant pb-gutter-md">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-headline text-headline-md text-light-primary">
                  Gallery Albums ({visibleAlbums.length})
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Batch albums remain empty until official PMA media is uploaded via Admin CMS.
                </p>
              </div>
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter media albums by category"
              >
                {(['All', ...MEDIA_CATEGORIES] as FilterValue[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={filter === cat}
                    onClick={() => setFilter(cat)}
                    className={`px-3 py-1.5 rounded-sm font-label text-label-sm transition-colors cursor-pointer border ${
                      filter === cat
                        ? 'bg-light-primary text-white border-light-primary'
                        : 'bg-white text-light-primary border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {visibleAlbums.length === 0 ? (
              <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-2">
                <span
                  className="material-symbols-outlined text-4xl text-slate-400"
                  aria-hidden="true"
                >
                  collections
                </span>
                <h3 className="font-headline text-title-lg text-light-primary">
                  No Published Albums in &ldquo;{filter}&rdquo;
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
                  Select another category or add an album in this category from the Admin CMS.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {visibleAlbums.map((album) => {
                  const safeCover = sanitizeUrl(album.coverUrl);
                  return (
                    <button
                      key={album.id}
                      type="button"
                      onClick={() => onNavigate(`/media/${album.id}`)}
                      className="group text-left bg-white border border-light-outline-variant rounded-md overflow-hidden flex flex-col transition-all duration-300 hover:border-light-primary hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <div className="relative h-52 w-full bg-[#0B2D63] overflow-hidden">
                        {safeCover ? (
                          <AcademyImage
                            src={safeCover}
                            alt={album.title}
                            isIllustrative={album.isIllustrative}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white/40">
                            <span className="material-symbols-outlined text-5xl" aria-hidden="true">
                              photo_album
                            </span>
                          </div>
                        )}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className="px-2 py-0.5 rounded-sm bg-[#071E44]/90 text-white font-label text-[11px] uppercase tracking-wider border border-white/15">
                            {album.category}
                          </span>
                          {!album.published && (
                            <span className="px-2 py-0.5 rounded-sm bg-amber-500 text-slate-950 font-label text-[11px] uppercase tracking-wider">
                              Hidden Draft
                            </span>
                          )}
                        </div>
                        {album.batchId && (
                          <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-sm bg-academy-gold text-light-primary font-mono text-[11px] font-semibold">
                            {album.batchId}
                          </span>
                        )}
                      </div>

                      <div className="p-gutter-lg flex flex-col gap-2 flex-1">
                        {album.eventDate && (
                          <span className="font-mono text-[11px] text-light-on-surface-variant">
                            {album.eventDate}
                          </span>
                        )}
                        <h3 className="font-headline text-title-lg text-light-primary group-hover:text-light-secondary transition-colors">
                          {album.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
                          {album.description}
                        </p>
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-mono text-slate-600">
                          <div className="flex items-center gap-3">
                            <span>
                              {album.photoCount} {album.photoCount === 1 ? 'Photo' : 'Photos'}
                            </span>
                            <span>
                              {album.videoCount} {album.videoCount === 1 ? 'Video' : 'Videos'}
                            </span>
                          </div>
                          <span className="font-label text-label-sm text-light-secondary inline-flex items-center gap-0.5">
                            Open
                            <span
                              className="material-symbols-outlined text-[15px]"
                              aria-hidden="true"
                            >
                              arrow_forward
                            </span>
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </ScrollReveal>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}

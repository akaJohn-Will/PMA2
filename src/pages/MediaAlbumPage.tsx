import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { PreFooterCta } from '../components/PreFooterCta';
import { ScrollReveal } from '../components/ScrollReveal';
import { useSiteData } from '../context/SiteDataContext';
import { AppDestination, MediaGalleryItem } from '../data/pmaData';
import { sanitizeUrl } from '../lib/firebase';

interface MediaAlbumPageProps {
  onNavigate: (to: AppDestination, sectionId?: string) => void;
}

type MediaFilter = 'All' | 'Photos' | 'Videos';

export function MediaAlbumPage({ onNavigate }: MediaAlbumPageProps) {
  const { albumId } = useParams<{ albumId: string }>();
  const { mediaAlbums, loadAlbumItems, isAdmin } = useSiteData();

  const album = mediaAlbums.find(
    (a) => a.id === albumId && (a.published || isAdmin)
  );

  const [items, setItems] = useState<MediaGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [filter, setFilter] = useState<MediaFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!albumId) return;
    let cancelled = false;
    setLoading(true);
    setLoadError('');
    loadAlbumItems(albumId)
      .then((res) => {
        if (!cancelled) setItems(res);
      })
      .catch(() => {
        if (!cancelled) setLoadError('Unable to load items for this album right now.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [albumId, loadAlbumItems]);

  const filteredItems = useMemo(() => {
    if (filter === 'All') return items;
    if (filter === 'Photos') return items.filter((i) => i.type === 'photo');
    return items.filter((i) => i.type === 'video');
  }, [items, filter]);

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    if (filteredItems.length === 0 || activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + filteredItems.length) % filteredItems.length);
  }, [filteredItems.length, activeIndex]);

  const showNext = useCallback(() => {
    if (filteredItems.length === 0 || activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % filteredItems.length);
  }, [filteredItems.length, activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  if (!album) {
    return (
      <section className="py-section-lg bg-light-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md items-start">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Media', to: '/media' },
              { label: 'Album Not Found' },
            ]}
            onNavigate={onNavigate}
          />
          <h1 className="font-headline text-headline-lg text-light-primary">Album Not Found</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            The requested media album could not be found or is currently hidden.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/media')}
            className="px-gutter-lg py-2.5 bg-light-primary text-white font-label text-label-md cursor-pointer"
          >
            Back to All Media Albums
          </button>
        </div>
      </section>
    );
  }

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] ?? null : null;
  const activeSafeUrl = sanitizeUrl(activeItem?.url);
  const photoCount = items.filter((i) => i.type === 'photo').length;
  const videoCount = items.filter((i) => i.type === 'video').length;

  return (
    <div>
      <section className="bg-light-primary text-light-on-primary py-section-lg border-b-4 border-academy-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Media', to: '/media' },
              { label: album.title },
            ]}
            onNavigate={onNavigate}
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-sm bg-academy-gold text-light-primary font-label text-label-md uppercase tracking-wide">
              {album.category}
            </span>
            {album.batchId && (
              <span className="px-2.5 py-0.5 rounded-sm bg-white/10 border border-white/20 text-white font-mono text-xs">
                {album.batchId}
              </span>
            )}
            {album.eventDate && (
              <span className="font-mono text-xs text-light-on-primary-container">
                {album.eventDate}
              </span>
            )}
          </div>
          <h1 className="font-headline text-display-md text-light-on-primary">{album.title}</h1>
          <p className="font-body text-body-lg text-light-on-primary-container max-w-3xl">
            {album.description}
          </p>
        </div>
      </section>

      <ScrollReveal>
        <section className="py-section-lg bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
              <button
                type="button"
                onClick={() => onNavigate('/media')}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-light-secondary hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                Back to Media Albums
              </button>

              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter album media type"
              >
                {[
                  { id: 'All' as const, label: `All (${items.length})` },
                  { id: 'Photos' as const, label: `Photos (${photoCount})` },
                  { id: 'Videos' as const, label: `Videos (${videoCount})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    onClick={() => {
                      setFilter(tab.id);
                      setActiveIndex(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-sm font-label text-label-sm border transition-colors cursor-pointer ${
                      filter === tab.id
                        ? 'bg-light-primary text-white border-light-primary'
                        : 'bg-white text-light-primary border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="py-12 text-center font-body text-body-md text-slate-600">
                Loading album items…
              </div>
            ) : loadError ? (
              <div className="bg-rose-50 border border-rose-300 text-rose-900 rounded-md p-gutter-lg font-body text-body-sm">
                {loadError}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-2">
                <span
                  className="material-symbols-outlined text-4xl text-slate-400"
                  aria-hidden="true"
                >
                  photo_library
                </span>
                <h2 className="font-headline text-title-lg text-light-primary">
                  Awaiting Official Media
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant max-w-lg">
                  No {filter === 'All' ? 'photos or videos' : filter.toLowerCase()} have been
                  published in this album yet. Administrators can upload authorized photos or add
                  videos via the Admin CMS.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {filteredItems.map((item, idx) => {
                  const thumb =
                    item.type === 'video'
                      ? sanitizeUrl(
                          item.posterUrl ||
                            (item.youtubeId
                              ? `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`
                              : item.url)
                        )
                      : sanitizeUrl(item.url);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="group text-left bg-white border border-light-outline-variant rounded-md overflow-hidden flex flex-col transition-all duration-300 hover:border-light-primary hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <div className="relative h-56 w-full bg-[#0B2D63] overflow-hidden">
                        {thumb ? (
                          <AcademyImage
                            src={thumb}
                            alt={item.alt || item.title}
                            isIllustrative={item.isIllustrative}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white/40">
                            <span className="material-symbols-outlined text-5xl" aria-hidden="true">
                              {item.type === 'video' ? 'videocam' : 'image'}
                            </span>
                          </div>
                        )}
                        {item.type === 'video' ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center bg-[#071E44]/35 group-hover:bg-[#071E44]/20 transition-colors"
                          >
                            <span className="w-14 h-14 rounded-full bg-cta-crimson text-white flex items-center justify-center shadow-lg">
                              <span className="material-symbols-outlined text-4xl">play_arrow</span>
                            </span>
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-[#071E44]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <span className="material-symbols-outlined text-[18px]">zoom_in</span>
                          </span>
                        )}
                      </div>
                      <div className="p-gutter-md flex flex-col gap-1.5 flex-1">
                        {item.dateLabel && (
                          <span className="font-mono text-[11px] text-light-on-surface-variant">
                            {item.dateLabel}
                          </span>
                        )}
                        <h2 className="font-headline text-title-md text-light-primary group-hover:text-light-secondary transition-colors">
                          {item.title}
                        </h2>
                        {item.caption && (
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {item.caption}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </ScrollReveal>

      {/* Accessible Lightbox / Video Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-[#071E44]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#0B2D63] border border-white/20 rounded-md overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 px-4 py-3 bg-[#071E44] border-b border-white/15">
                <div className="min-w-0">
                  <p className="font-headline text-title-md text-white truncate">
                    {activeItem.title}
                  </p>
                  <p className="font-mono text-[11px] text-white/70">
                    Item {activeIndex + 1} of {filteredItems.length}
                    {activeItem.dateLabel ? ` · ${activeItem.dateLabel}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close media viewer"
                  className="w-9 h-9 rounded-sm border border-white/25 text-white hover:bg-white/10 inline-flex items-center justify-center cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center">
                {activeItem.type === 'video' && activeItem.youtubeId ? (
                  <div className="w-full aspect-video">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${activeItem.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                      title={activeItem.title}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : activeItem.type === 'video' && activeSafeUrl ? (
                  <video
                    src={activeSafeUrl}
                    controls
                    autoPlay
                    className="w-full max-h-[65vh]"
                  />
                ) : activeSafeUrl ? (
                  <img
                    src={activeSafeUrl}
                    alt={activeItem.alt || activeItem.title}
                    className="w-full max-h-[65vh] object-contain"
                  />
                ) : null}

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous media item"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071E44]/85 hover:bg-[#071E44] border border-white/30 text-white inline-flex items-center justify-center cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        chevron_left
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next media item"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071E44]/85 hover:bg-[#071E44] border border-white/30 text-white inline-flex items-center justify-center cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        chevron_right
                      </span>
                    </button>
                  </>
                )}
              </div>

              {(activeItem.caption || activeItem.isIllustrative) && (
                <div className="px-5 py-4 bg-[#071E44] border-t border-white/15 flex flex-col gap-1">
                  {activeItem.caption && (
                    <p className="font-body text-body-sm text-white/90">{activeItem.caption}</p>
                  )}
                  {activeItem.isIllustrative && (
                    <p className="font-label text-[11px] text-academy-gold-soft">
                      Illustrative image — replace with authorized PMA photography via Admin CMS.
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}

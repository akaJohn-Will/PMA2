import { useMemo, useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { PreFooterCta } from '../components/PreFooterCta';
import { ScrollReveal } from '../components/ScrollReveal';
import { AppDestination, MEDIA_ALBUMS } from '../data/pmaData';

interface MediaPageProps {
  onNavigate: (to: AppDestination, sectionId?: string) => void;
}

type AlbumFilter = 'All' | 'Photos' | 'Videos';

export function MediaPage({ onNavigate }: MediaPageProps) {
  const [filter, setFilter] = useState<AlbumFilter>('All');

  const albums = useMemo(() => {
    const published = MEDIA_ALBUMS.filter((a) => a.published);
    if (filter === 'All') return published;
    return published.filter((a) => a.category === filter);
  }, [filter]);

  return (
    <div>
      <section className="bg-light-primary text-light-on-primary py-section-lg border-b-4 border-academy-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Media' }]} onNavigate={onNavigate} />
          <h1 className="font-headline text-display-md text-light-on-primary">
            Media Gallery &amp; Albums
          </h1>
          <p className="font-body text-body-lg text-light-on-primary-container max-w-3xl">
            Browse Pakistan Marine Academy concept gallery albums covering parades, practical
            training, sports, campus facilities, official visits, cadet life, professional
            training, and embedded video.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF9E6] border-b border-academy-gold/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-gutter-md flex items-start gap-3">
          <span className="material-symbols-outlined text-light-tertiary shrink-0" aria-hidden="true">
            info
          </span>
          <p className="font-body text-body-sm text-light-on-surface">
            <strong>Prototype Imagery Notice:</strong> Photos currently displayed across these
            albums are <em>generic illustrative maritime visuals</em> used strictly to demonstrate
            layout during concept review. They are not actual Pakistan Marine Academy photographs
            and must be replaced with authorized PMA media prior to public launch.
          </p>
        </div>
      </section>

      <ScrollReveal>
        <section className="py-section-lg bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-primary">
                  Gallery Albums ({albums.length})
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Select any album to view items in a full-resolution lightbox or video player.
                </p>
              </div>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter media albums">
                {(['All', 'Photos', 'Videos'] as AlbumFilter[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab}
                    onClick={() => setFilter(tab)}
                    className={`px-gutter-md py-1.5 rounded-sm font-label text-label-md transition-colors cursor-pointer border ${
                      filter === tab
                        ? 'bg-light-primary text-white border-light-primary'
                        : 'bg-white text-light-primary border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {albums.map((album) => {
                const countLabel =
                  album.category === 'Videos'
                    ? `${album.items.length} ${album.items.length === 1 ? 'Video' : 'Videos'}`
                    : `${album.items.length} ${album.items.length === 1 ? 'Photo' : 'Photos'}`;
                return (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => onNavigate(`/media/${album.id}`)}
                    className="group text-left bg-white border border-light-outline-variant rounded-md overflow-hidden flex flex-col transition-all duration-300 hover:border-light-primary hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <div className="relative h-52 w-full bg-[#0B2D63] overflow-hidden">
                      <AcademyImage
                        src={album.coverImage}
                        alt={album.coverAlt}
                        isIllustrative={album.isIllustrative}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-sm bg-[#071E44]/90 text-white font-label text-[11px] uppercase tracking-wider border border-white/15">
                        {album.category} · {countLabel}
                      </span>
                      {album.category === 'Videos' && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-[#071E44]/30 group-hover:bg-[#071E44]/20 transition-colors"
                        >
                          <span className="w-12 h-12 rounded-full bg-cta-crimson text-white flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-3xl">play_arrow</span>
                          </span>
                        </span>
                      )}
                    </div>

                    <div className="p-gutter-lg flex flex-col gap-2 flex-1">
                      <span className="font-mono text-[11px] text-light-on-surface-variant">
                        {album.eventDate}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-primary group-hover:text-light-secondary transition-colors">
                        {album.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
                        {album.description}
                      </p>
                      <span className="pt-2 font-label text-label-md text-light-secondary inline-flex items-center gap-1">
                        Open Album
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Honest Media Administration / Backend Requirements Note */}
      <ScrollReveal>
        <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
            <div className="bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-3">
              <div className="flex items-center gap-2 text-light-primary">
                <span className="material-symbols-outlined text-academy-gold" aria-hidden="true">
                  admin_panel_settings
                </span>
                <h2 className="font-headline text-title-lg">
                  Media Management &amp; Backend Requirements
                </h2>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                This concept build stores album metadata in <code className="font-mono">src/data/pmaData.ts</code>{' '}
                and does <strong>not</strong> include a simulated upload or admin panel because
                browser-only storage cannot provide permanent, secure, multi-user publishing.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                To enable an authenticated Media CMS for PMA staff (creating/editing/deleting
                albums, uploading multi-photo batches, replacing covers, embedding YouTube videos,
                and toggling published/hidden status), provision a persistent backend such as{' '}
                <strong>Firebase Authentication</strong> (role-restricted admin access),{' '}
                <strong>Cloud Firestore</strong> (album &amp; media metadata), and{' '}
                <strong>Firebase Cloud Storage</strong> (original photos with enforced security
                rules and size/type validation). Full setup guidance is documented in{' '}
                <code className="font-mono">CONTENT_EDITING_GUIDE.md</code>.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}

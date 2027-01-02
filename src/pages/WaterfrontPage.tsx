import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { useSiteData } from '../context/SiteDataContext';
import { ASSET_INVENTORY, IMAGES, RoutePath } from '../data/pmaData';
import { sanitizeUrl } from '../lib/firebase';

interface WaterfrontPageProps {
  onNavigate: (to: RoutePath) => void;
}

const CAMPUS_STATS = [
  { value: '136', label: 'Acres (Approx. Campus Footprint)' },
  { value: 'Karachi', label: 'Hawksbay Road, Mauripur' },
  { value: 'STW', label: 'Co-Located Seamen Training Wing' },
  { value: '1962', label: 'Academy Origin Year' },
];

export function WaterfrontPage({ onNavigate }: WaterfrontPageProps) {
  const { siteConfig } = useSiteData();
  const safeMapEmbedUrl = sanitizeUrl(siteConfig.mapEmbedUrl);
  const safeMapUrl = sanitizeUrl(siteConfig.mapUrl);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Campus & Location' }]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">
              Campus &amp; Location
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Pakistan Marine Academy occupies an approximately 136-acre waterfront campus along{' '}
              <strong>{siteConfig.addressLine1}</strong>, {siteConfig.addressLine2}. The site
              brings together academic blocks, simulators, workshops, residential cadet
              accommodation, and the co-located Seamen Training Wing (STW).
            </p>
            <div className="flex flex-wrap gap-3 pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/waterfront/fleet')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Explore PMA Facilities &amp; Labs
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              {safeMapUrl && (
                <a
                  href={safeMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-gutter-lg py-3 rounded-sm border border-light-primary-container text-light-primary-container hover:bg-light-surface-container font-label text-label-lg transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              )}
            </div>
          </div>
          <div className="lg:col-span-6">
            <AcademyImage
              src={IMAGES.campusLocation}
              alt={ASSET_INVENTORY.campusLocation.alt}
              slotLabel={ASSET_INVENTORY.campusLocation.slotLabel}
              isIllustrative={false}
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Embedded PMA Google Maps Location */}
      {safeMapEmbedUrl && (
        <section
          id="campus-map"
          className="scroll-mt-28 py-section-lg bg-white border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
                  Location Map
                </span>
                <h2 className="font-headline text-headline-lg text-light-primary-container mt-0.5">
                  Find Pakistan Marine Academy, Karachi
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {siteConfig.addressLine1}, {siteConfig.addressLine2}
                </p>
              </div>
              {safeMapUrl && (
                <a
                  href={safeMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary hover:underline font-label text-label-md inline-flex items-center gap-1"
                >
                  <span>View larger map</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              )}
            </div>

            <div className="rounded-md overflow-hidden border border-light-outline-variant shadow-sm bg-slate-100">
              <iframe
                src={safeMapEmbedUrl}
                title="Pakistan Marine Academy, Karachi — Google Maps Location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[380px] border-0"
              />
            </div>
          </div>
        </section>
      )}

      <section className="py-section-lg bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Academic &amp; Simulator Zone
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Includes the main academic block (Quaid Block referenced in public records), library,
              Full Mission Bridge Simulator, Engine Plant Simulator, and GMDSS Simulator.
            </p>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Seamen Training Wing (STW)
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Co-located on campus (merged in 1997 per public history records) delivering GP-III
              rating training and post-sea professional courses.
            </p>
          </article>
          <article
            id="accommodation"
            className="scroll-mt-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Residential &amp; Community Facilities
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Public records list cadet hostels/houses, a medical centre, a mosque, and staff
              residences. Confirm detailed campus map and access rules with PMA.
            </p>
          </article>
        </div>
      </section>

      <section className="py-section-lg bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-2 md:grid-cols-4 gap-gutter-lg text-center">
          {CAMPUS_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-gutter-md bg-light-primary rounded-md border border-light-secondary flex flex-col gap-1"
            >
              <span className="font-headline text-display-md text-academy-gold tabular-nums">
                {stat.value}
              </span>
              <span className="font-body text-body-sm text-light-on-primary-container">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

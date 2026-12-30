import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { PreFooterCta } from '../components/PreFooterCta';
import { ASSET_INVENTORY, CADET_HOUSES, IMAGES, RoutePath, SITE_CONFIG } from '../data/pmaData';

interface AboutPageProps {
  onNavigate: (to: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'About PMA' }]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-3 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              In This Section
            </h2>
            <nav className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="text-left px-2.5 py-2 rounded-sm bg-light-surface-container text-light-primary-container font-label text-label-md cursor-pointer"
              >
                About PMA
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about/leadership')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Leadership, History &amp; Houses
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about/newsroom')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                News, Notices &amp; Downloads
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about/alumni-visitors')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Alumni, Parents &amp; Visitors
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Admission Steps &amp; PET
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/apply')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Inquiry &amp; Forms
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions')}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
              >
                Admissions Overview
              </button>
            </nav>
          </div>

          <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-academy-gold">Official Contact</h3>
            <p className="font-body text-body-sm text-light-on-primary-container">
              {SITE_CONFIG.contact.addressLine1}
              <br />
              {SITE_CONFIG.contact.addressLine2}
            </p>
            <p className="font-mono text-mono-md text-light-on-primary tabular-nums text-xs">
              {SITE_CONFIG.contact.phone}
            </p>
            <p className="font-body text-body-sm text-light-on-primary-container break-all">
              {SITE_CONFIG.contact.email}
            </p>
            <p className="font-body text-[11px] text-white/75 pt-1">
              {SITE_CONFIG.contact.hoursNote}
            </p>
          </div>
        </aside>

        {/* Main Body */}
        <div className="lg:col-span-9 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container text-balance">
              About Pakistan Marine Academy (PMA), Karachi
            </h1>
            <AcademyImage
              src={IMAGES.aboutCampus}
              alt={ASSET_INVENTORY.aboutCampus.alt}
              slotLabel={ASSET_INVENTORY.aboutCampus.slotLabel}
              isIllustrative
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Pakistan Marine Academy (PMA) is a public-sector maritime education and training
              institution operating under the Federal Ministry of Maritime Affairs, Government of
              Pakistan. It provides pre-sea and post-sea professional training for Merchant Navy
              cadets and seafarers aligned with International Maritime Organization (IMO) STCW
              standards.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Originally established in 1962 in Chittagong (then East Pakistan), the Academy moved
              to Karachi following 1971 and now occupies an approximately 136-acre waterfront campus
              along Hawksbay Road, Mauripur, Karachi. Its two-year pre-sea Associate Degree
              programs in Nautical Science and Marine Engineering are affiliated with NED
              University of Engineering &amp; Technology, Karachi.
            </p>
          </div>

          <div
            id="mission"
            className="scroll-mt-28 flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-xl"
          >
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              Mission &amp; Objectives
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Across residential cadet training and rating-level instruction, PMA prepares maritime
              personnel in line with IMO/STCW competency requirements and national maritime needs.
              [PMA confirmation required: Insert official verbatim Academy mission and vision
              statement once supplied.]
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-3xl text-light-secondary"
                  aria-hidden="true"
                >
                  school
                </span>
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  NED University Affiliation
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Two-year Associate Degree programs in Nautical Science and Marine Engineering.
                </p>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-3xl text-light-secondary"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  IMO / STCW Alignment
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Pre-sea and post-sea competency training aligned with international maritime
                  conventions.
                </p>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-3xl text-light-secondary"
                  aria-hidden="true"
                >
                  anchor
                </span>
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  Seamen Training Wing (STW)
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Co-located wing conducting GP-III rating training and post-sea courses for
                  practicing seafarers.
                </p>
              </article>
            </div>
          </div>

          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              Cadet Houses (Editable List)
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Public records list five cadet divisions named after national leaders, and the
              project owner has supplied an additional house name (Liaqat). The complete official
              house list, spelling, and number of houses must be verified with PMA.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md">
              {CADET_HOUSES.map((house) => (
                <div
                  key={house.name}
                  className="bg-white border border-light-outline-variant rounded-sm p-4 flex flex-col gap-1"
                >
                  <span className="font-headline text-title-md text-light-primary-container">
                    {house.name}
                  </span>
                  <span className="font-body text-[11px] text-light-on-surface-variant">
                    {house.status}
                  </span>
                </div>
              ))}
            </div>
            <p className="font-body text-xs text-light-on-surface-variant pt-1">
              {SITE_CONFIG.mottoPlaceholder}
            </p>
          </div>
        </div>
      </section>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}

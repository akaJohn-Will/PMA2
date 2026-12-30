import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ASSET_INVENTORY, IMAGES, RoutePath } from '../data/pmaData';

interface SeaYearPageProps {
  onNavigate: (to: RoutePath) => void;
}

const SEA_TRAINING_FACTS = [
  { value: 'No', label: 'PMA-Owned Training Ships (Uses External Partners)' },
  { value: 'STCW', label: 'Regulatory Sea-Service Competency Framework' },
  { value: 'Verify', label: 'Confirm Current PNCO / PNSC & KPT Arrangements' },
];

export function SeaYearPage({ onNavigate }: SeaYearPageProps) {
  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Shipboard Training & Apprenticeship' }]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container text-balance">
              Shipboard Training &amp; Apprenticeship
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Following pre-sea residential study at Pakistan Marine Academy, cadets progress toward
              practical shipboard training and/or engineering workshop apprenticeships required for
              statutory Merchant Navy certification under international STCW guidelines.
            </p>
            <div className="bg-light-surface-container-low border-l-4 border-maritime-accent border border-light-outline-variant rounded-sm p-gutter-md">
              <p className="font-body text-body-sm text-light-on-surface">
                <strong>Important Clarification:</strong> Pakistan Marine Academy does{' '}
                <strong>not</strong> own its own training ship or fleet. No vessel is represented as
                PMA-owned on this website. Specific sea-time durations, ship names, routes, and
                placement schedules are omitted pending official confirmation.
              </p>
            </div>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/sea-year/vessels')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Apprenticeship &amp; Port Partners
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <AcademyImage
              src={IMAGES.shipboardTraining}
              alt={ASSET_INVENTORY.shipboardTraining.alt}
              slotLabel={ASSET_INVENTORY.shipboardTraining.slotLabel}
              isIllustrative
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="py-section-lg bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg text-center">
          {SEA_TRAINING_FACTS.map((stat) => (
            <div
              key={stat.label}
              className="p-gutter-lg bg-light-primary rounded-md border border-light-secondary flex flex-col gap-1"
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

      <section className="py-section-lg bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article
            id="pre-sea"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-light-secondary">
              Stage 1 · Residential
            </span>
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Pre-Sea Training
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Two-year residential Associate Degree programs in Nautical Science and Marine
              Engineering (affiliated with NED University of Engineering &amp; Technology), plus
              separate pre-sea GP-III rating training through the Seamen Training Wing.
            </p>
          </article>
          <article
            id="practical"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-light-secondary">
              Stage 2 · Hands-On
            </span>
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Practical &amp; Seamanship Training
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Campus-based seamanship, workshops, navigation, GMDSS, and propulsion simulator
              exercises designed to develop practical readiness prior to sea service.
            </p>
          </article>
          <article
            id="safety"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-light-secondary">
              STCW Standards
            </span>
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Safety &amp; Survival Training
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Mandatory safety, firefighting, first-aid, and survival competencies aligned with
              IMO/STCW standards. Exact active module titles and facility schedules require
              confirmation with STW.
            </p>
          </article>
          <article
            id="post-sea"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-light-secondary">
              Seamen Training Wing (STW)
            </span>
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Post-Sea Training
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Specialized professional and refresher courses for active seafarers delivered through
              the Seamen Training Wing. Confirm current calendar and enrollment procedures with PMA.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

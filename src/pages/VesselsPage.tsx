import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ASSET_INVENTORY, IMAGES, RoutePath, SHIPBOARD_PARTNERS } from '../data/pmaData';

interface VesselsPageProps {
  onNavigate: (to: RoutePath) => void;
}

type PartnerFilter = 'all' | 'shipboard' | 'port';

const PREP_ITEMS = [
  'Verify current documentation requirements with PMA and Mercantile Marine authorities.',
  'Confirm statutory STCW safety courses delivered through the Seamen Training Wing (STW).',
  '[PMA confirmation required: Official shipboard placement rules and merit allocation criteria.]',
  '[PMA confirmation required: Exact acronym, full name, and role of PNCO alongside KPT and PNSC.]',
];

export function VesselsPage({ onNavigate }: VesselsPageProps) {
  const [filter, setFilter] = useState<PartnerFilter>('all');

  const visiblePartners =
    filter === 'all' ? SHIPBOARD_PARTNERS : SHIPBOARD_PARTNERS.filter((v) => v.category === filter);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shipboard Training & Apprenticeship', to: '/sea-year' },
          { label: 'Apprenticeship & Port Partners' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              External Maritime Placements · No PMA-Owned Ships
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary">
              Shipboard Training &amp; Apprenticeship Partners
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Pakistan Marine Academy does not own its own training vessel. Practical sea service
              and industrial workshop apprenticeship pathways involve external maritime
              organizations. Specific operational agreements—including the owner-supplied reference
              to PNCO and KPT—must be verified directly with PMA.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AcademyImage
              src={IMAGES.shipboardTraining}
              alt={ASSET_INVENTORY.shipboardTraining.alt}
              slotLabel={ASSET_INVENTORY.shipboardTraining.slotLabel}
              isIllustrative={false}
              className="w-full h-64 object-cover rounded-md border-2 border-academy-gold shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter training partners">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              All Pathways
            </button>
            <button
              type="button"
              onClick={() => setFilter('shipboard')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'shipboard'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Shipboard / Carriers
            </button>
            <button
              type="button"
              onClick={() => setFilter('port')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'port'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Port &amp; Verification Items
            </button>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/sea-year')}
            className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer"
          >
            Back to Shipboard Training
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {visiblePartners.map((v) => (
            <article
              key={v.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <span className="font-mono text-label-md text-light-secondary">{v.kicker}</span>
              <h2 className="font-headline text-title-lg text-light-primary-container">{v.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{v.desc}</p>
            </article>
          ))}
        </div>

        {/* Apprenticeship Notes & Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                Important Note on PNCO, PNSC &amp; KPT
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Public records document cadet engagement and paid internships through{' '}
                <strong>Pakistan National Shipping Corporation (PNSC)</strong> and industrial
                workshop apprenticeship links involving <strong>Karachi Port Trust (KPT)</strong>.
                The project owner also referenced <strong>PNCO</strong>. Because we must not
                silently substitute one acronym for another, PNCO is explicitly preserved as an
                editable placeholder until PMA confirms its exact institutional identity and role.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                <div className="font-headline text-headline-lg text-academy-gold tabular-nums">
                  PNSC
                </div>
                <div className="font-body text-body-sm text-light-on-primary-container">
                  National Carrier Cadet Placements
                </div>
              </div>
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                <div className="font-headline text-headline-lg text-academy-gold tabular-nums">
                  KPT
                </div>
                <div className="font-body text-body-sm text-light-on-primary-container">
                  Port &amp; Workshop Reference
                </div>
              </div>
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                <div className="font-headline text-headline-lg text-academy-gold tabular-nums">
                  PNCO?
                </div>
                <div className="font-body text-body-sm text-light-on-primary-container">
                  Owner Verification Required
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-md text-light-primary-container">
              Items Pending Confirmation
            </h3>
            <ul className="flex flex-col divide-y divide-light-outline-variant">
              {PREP_ITEMS.map((item) => (
                <li
                  key={item}
                  className="py-3 flex items-start gap-3 font-body text-body-md text-light-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ASSET_INVENTORY, IMAGES, RoutePath } from '../data/pmaData';

interface FleetPageProps {
  onNavigate: (to: RoutePath) => void;
}

type FacilityFilter = 'all' | 'simulators' | 'workshops' | 'campus';

const FACILITY_ITEMS = [
  {
    id: 'bridge-sim',
    kicker: 'SIMULATOR · REPORTED IN PUBLIC RECORDS',
    title: 'Full Mission Bridge Simulator',
    desc: 'Supports navigation, manoeuvring, and watchkeeping training for nautical cadets aligned with STCW standards. [Confirm equipment specifications with PMA.]',
    category: 'simulators' as const,
  },
  {
    id: 'engine-sim',
    kicker: 'SIMULATOR · REPORTED IN PUBLIC RECORDS',
    title: 'Engine Plant Simulator',
    desc: 'Simulates marine propulsion and machinery room operations for engineering cadets. [Confirm current configuration and capacity with PMA.]',
    category: 'simulators' as const,
  },
  {
    id: 'gmdss-sim',
    kicker: 'SIMULATOR · REPORTED IN PUBLIC RECORDS',
    title: 'GMDSS Simulator',
    desc: 'Global Maritime Distress and Safety System simulator supporting maritime radio communications and emergency safety training.',
    category: 'simulators' as const,
  },
  {
    id: 'workshops',
    kicker: 'ENGINEERING TRAINING',
    title: 'Marine Engineering Workshops',
    desc: 'Hands-on mechanical, fabrication, and marine engineering workshop facilities on campus. [Confirm individual lab names and machinery lists with PMA.]',
    category: 'workshops' as const,
  },
  {
    id: 'stw-wing',
    kicker: 'SEAMEN TRAINING WING',
    title: 'Seamen Training Wing (STW)',
    desc: 'Dedicated campus wing running General Purpose-III (GP-III) pre-sea rating training and post-sea STCW courses.',
    category: 'workshops' as const,
  },
  {
    id: 'campus-infra',
    kicker: 'ACADEMIC & RESIDENTIAL',
    title: 'Academic Block, Hostels, Medical Centre & Mosque',
    desc: 'Public records cite Quaid Block, cadet residential accommodation/houses, a campus medical centre, and a mosque within the 136-acre Hawksbay Road campus.',
    category: 'campus' as const,
  },
];

export function FleetPage({ onNavigate }: FleetPageProps) {
  const [filter, setFilter] = useState<FacilityFilter>('all');

  const visibleItems =
    filter === 'all' ? FACILITY_ITEMS : FACILITY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Campus & Location', to: '/waterfront' },
          { label: 'PMA Facilities & Labs' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              Hawksbay Road Campus · Karachi
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary">
              PMA Facilities &amp; Labs
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Overview of reported simulators, workshops, academic spaces, and residential
              infrastructure at Pakistan Marine Academy. PMA does not operate a fleet of its own
              training ships; this page focuses strictly on shore-based facilities.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AcademyImage
              src={IMAGES.bridgeSimulator}
              alt={ASSET_INVENTORY.bridgeSimulator.alt}
              slotLabel={ASSET_INVENTORY.bridgeSimulator.slotLabel}
              isIllustrative={false}
              className="w-full h-64 object-cover rounded-md border-2 border-academy-gold shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter PMA facilities and labs"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              All Facilities
            </button>
            <button
              type="button"
              onClick={() => setFilter('simulators')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'simulators'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Simulators
            </button>
            <button
              type="button"
              onClick={() => setFilter('workshops')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'workshops'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Workshops &amp; STW
            </button>
            <button
              type="button"
              onClick={() => setFilter('campus')}
              className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors cursor-pointer ${
                filter === 'campus'
                  ? 'bg-light-primary-container text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
              }`}
            >
              Academic &amp; Living
            </button>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/waterfront')}
            className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer"
          >
            Back to Campus &amp; Location
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <span
                className={`font-mono text-label-md ${
                  item.category === 'campus' ? 'text-light-tertiary' : 'text-light-secondary'
                }`}
              >
                {item.kicker}
              </span>
              <h2 className="font-headline text-title-lg text-light-primary-container">
                {item.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

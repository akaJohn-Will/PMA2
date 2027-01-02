import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ASSET_INVENTORY, CADET_HOUSES, IMAGES, RoutePath } from '../data/pmaData';

interface LeadershipPageProps {
  onNavigate: (to: RoutePath) => void;
}

type SectionFilter = 'all' | 'leadership' | 'history' | 'houses';

const LEADERSHIP_CARDS = [
  {
    kicker: 'Federal Oversight',
    title: 'Ministry of Maritime Affairs',
    desc: 'Pakistan Marine Academy operates as a public-sector maritime training institution under the Federal Ministry of Maritime Affairs, Government of Pakistan.',
  },
  {
    kicker: 'Head of Academy',
    title: 'Office of the Commandant',
    desc: 'Public records identify Commodore Fazal ur Rehman SI(M) in official profiles. [PMA confirmation required: Verify current incumbent Commandant name, rank, and official message before publication.]',
  },
  {
    kicker: 'Academic & Regulatory Links',
    title: 'NED University & Mercantile Marine Dept.',
    desc: 'Associate Degree programs are affiliated with NED University of Engineering & Technology, Karachi, alongside regulatory coordination with national maritime authorities.',
  },
];

const ACCREDITATION_ITEMS = [
  'Affiliated with NED University of Engineering & Technology, Karachi (Associate Degree)',
  'Recognized under Federal Ministry of Maritime Affairs, Government of Pakistan',
  'Training aligned with IMO STCW international standards',
  '[PMA confirmation required: Current HEC recognition wording & certificate titles]',
];

export function LeadershipPage({ onNavigate }: LeadershipPageProps) {
  const [filter, setFilter] = useState<SectionFilter>('all');

  const tabs: { id: SectionFilter; label: string }[] = [
    { id: 'all', label: 'All Sections' },
    { id: 'leadership', label: 'Leadership & Governance' },
    { id: 'history', label: 'History & Affiliations' },
    { id: 'houses', label: 'Cadet Houses' },
  ];

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Leadership, History & Houses' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="bg-light-primary text-light-on-primary py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md">
          <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
            Governance, Heritage &amp; Houses
          </span>
          <h1 className="font-headline text-display-md text-light-on-primary">
            Leadership, History &amp; Cadet Houses
          </h1>
          <p className="font-body text-body-lg text-light-on-primary-container max-w-3xl text-pretty">
            Established in 1962 as the Mercantile Marine Academy in Chittagong (then East Pakistan)
            and relocated to Karachi after 1971, Pakistan Marine Academy trains Merchant Navy
            personnel under the Federal Ministry of Maritime Affairs.
          </p>
        </div>
      </section>

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter leadership and history sections"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer"
          >
            Back to About PMA
          </button>
        </div>

        {(filter === 'all' || filter === 'leadership') && (
          <div id="leadership" className="scroll-mt-28 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              Governance &amp; Administration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {LEADERSHIP_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
                    {card.kicker}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-primary-container">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {card.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'history') && (
          <div id="history" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg text-light-primary-container">
                  Historical Milestones
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Originally founded in 1962 in Chittagong, the Academy relocated to Karachi
                  following 1971 and transitioned to its permanent Hawksbay Road campus in the late
                  1970s (public sources vary between 1976 and 1978; exact dedication dates require
                  PMA verification). In 1997, the Seamen Training Wing merged into the Academy
                  campus.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                  <div className="font-headline text-display-md text-academy-gold tabular-nums">
                    1962
                  </div>
                  <div className="font-body text-body-sm text-light-on-primary-container">
                    Established as Mercantile Marine Academy
                  </div>
                </div>
                <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                  <div className="font-headline text-display-md text-academy-gold tabular-nums">
                    1971
                  </div>
                  <div className="font-body text-body-sm text-light-on-primary-container">
                    Relocated to Karachi &amp; renamed PMA
                  </div>
                </div>
                <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-md text-center">
                  <div className="font-headline text-headline-lg text-academy-gold">136 Acres</div>
                  <div className="font-body text-body-sm text-light-on-primary-container">
                    Hawksbay Road Campus
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-md text-light-primary-container">
                Affiliations &amp; Oversight
              </h3>
              <ul className="flex flex-col divide-y divide-light-outline-variant">
                {ACCREDITATION_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="py-3 flex items-start gap-3 font-body text-body-md text-light-on-surface"
                  >
                    <span
                      className="material-symbols-outlined text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'houses') && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5">
              <AcademyImage
                src={IMAGES.heritageBuilding}
                alt={ASSET_INVENTORY.heritageBuilding.alt}
                slotLabel={ASSET_INVENTORY.heritageBuilding.slotLabel}
                isIllustrative={false}
                className="w-full h-72 lg:h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-center gap-gutter-md">
              <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
                Editable House Structure · Verify with PMA
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                Cadet Houses / Divisions
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                No house histories, colours, mottos, or achievements are invented here. Confirm the
                complete official house list, spelling, and total count with PMA authorities.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CADET_HOUSES.map((house) => (
                  <div
                    key={house.name}
                    className="p-3 rounded-sm border border-light-outline-variant bg-light-surface-container-low"
                  >
                    <div className="font-headline text-title-md text-light-primary-container">
                      {house.name}
                    </div>
                    <div className="font-body text-[11px] text-light-secondary">{house.status}</div>
                  </div>
                ))}
              </div>
              <div className="pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('/regimental-life')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary transition-colors font-label text-label-lg cursor-pointer"
                >
                  View Cadet Life
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

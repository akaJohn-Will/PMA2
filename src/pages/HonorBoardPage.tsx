import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { ASSET_INVENTORY, IMAGES, RoutePath } from '../data/pmaData';

interface HonorBoardPageProps {
  onNavigate: (to: RoutePath) => void;
}

type RegFilter = 'all' | 'leadership' | 'awards';

const PILLAR_CARDS = [
  {
    id: 'cadet-captains',
    category: 'leadership' as const,
    kicker: 'CADET LEADERSHIP · EDITABLE',
    kickerClass: 'text-light-tertiary',
    title: 'House & Senior Cadet Appointments',
    desc: 'Public records reference Cadet Captains leading divisions/houses and a Chief Cadet Captain. Confirm exact current hierarchy and selection rules with PMA.',
  },
  {
    id: 'awards-placeholder',
    category: 'awards' as const,
    kicker: 'HONOURS & AWARDS · PLACEHOLDER',
    kickerClass: 'text-light-secondary',
    title: 'Batch Awards & Distinctions',
    desc: '[PMA confirmation required: Placeholder for official academic medals, best cadet distinctions, and passing-out parade awards. No awards are invented here.]',
  },
  {
    id: 'clubs-placeholder',
    category: 'leadership' as const,
    kicker: 'ACTIVITIES · PLACEHOLDER',
    kickerClass: 'text-light-secondary',
    title: 'Co-Curricular Societies & Band',
    desc: '[PMA confirmation required: Add verified cadet societies, ceremonial units, drill squads, and clubs active at Pakistan Marine Academy.]',
  },
];

export function HonorBoardPage({ onNavigate }: HonorBoardPageProps) {
  const [filter, setFilter] = useState<RegFilter>('all');

  const visibleCards =
    filter === 'all' ? PILLAR_CARDS : PILLAR_CARDS.filter((card) => card.category === filter);

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Cadet Life', to: '/regimental-life' },
          { label: 'Cadet Awards & Leadership' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              Leadership · Conduct · Placeholder Archive
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary text-balance">
              Cadet Awards &amp; Leadership
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Editable structure reserved for verified Pakistan Marine Academy cadet leadership
              appointments, passing-out awards, and co-curricular societies. Do not publish names or
              honours without official confirmation.
            </p>
          </div>
          <div className="lg:col-span-5 group">
            <div className="overflow-hidden rounded-md border-2 border-academy-gold shadow-lg">
              <AcademyImage
                src={IMAGES.cadetFormation}
                alt={ASSET_INVENTORY.cadetFormation.alt}
                slotLabel={ASSET_INVENTORY.cadetFormation.slotLabel}
                isIllustrative
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filter */}
      <ScrollReveal>
        <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filter cadet leadership and awards"
            >
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                All Items
              </button>
              <button
                type="button"
                onClick={() => setFilter('leadership')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'leadership'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Cadet Leadership
              </button>
              <button
                type="button"
                onClick={() => setFilter('awards')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'awards'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Awards &amp; Distinctions
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/regimental-life')}
              className="text-light-secondary hover:underline font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Back to Cadet Life
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleCards.map((card) => (
              <article
                key={card.id}
                id={card.id === 'cadet-captains' ? 'leadership' : card.id === 'awards-placeholder' ? 'awards' : card.id}
                className="scroll-mt-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:border-light-secondary"
              >
                <span className={`font-mono text-label-md ${card.kickerClass}`}>{card.kicker}</span>
                <h2 className="font-headline text-title-lg text-light-primary-container">
                  {card.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{card.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}

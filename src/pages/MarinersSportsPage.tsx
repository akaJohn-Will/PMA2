import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { ASSET_INVENTORY, IMAGES, RoutePath } from '../data/pmaData';

interface MarinersSportsPageProps {
  onNavigate: (to: RoutePath) => void;
}

type SportFilter = 'all' | 'teams' | 'fitness';

const SPORTS_CARDS = [
  {
    id: 'house-competitions',
    category: 'teams' as const,
    kicker: 'INTER-HOUSE · PLACEHOLDER',
    kickerClass: 'text-light-tertiary',
    title: 'Inter-House Sports & Tournaments',
    desc: '[PMA confirmation required: Confirm annual inter-house sports competitions, trophies, and participating cadet divisions.]',
  },
  {
    id: 'team-sports',
    category: 'teams' as const,
    kicker: 'SPORTS INVENTORY · PLACEHOLDER',
    kickerClass: 'text-light-secondary',
    title: 'Active Sports & Games',
    desc: '[PMA confirmation required: Add the official list of sports offered at Pakistan Marine Academy Karachi.]',
  },
  {
    id: 'physical-readiness',
    category: 'fitness' as const,
    kicker: 'CONDITIONING & PT',
    kickerClass: 'text-light-secondary',
    title: 'Physical Training & Readiness',
    desc: 'Structured physical fitness preparation supporting cadet health and maritime service readiness. Refer to the official admissions call letter for PET standards.',
  },
];

export function MarinersSportsPage({ onNavigate }: MarinersSportsPageProps) {
  const [filter, setFilter] = useState<SportFilter>('all');

  const visibleCards =
    filter === 'all' ? SPORTS_CARDS : SPORTS_CARDS.filter((card) => card.category === filter);

  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Athletics', to: '/athletics' },
          { label: 'Sports & Physical Readiness' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              PMA Athletics · Physical Development
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary text-balance">
              Sports &amp; Physical Readiness
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Overview slot for Pakistan Marine Academy sports activities, inter-house tournaments,
              and physical conditioning programs. No unverified sports titles, badges, or records
              are displayed on this concept draft.
            </p>
          </div>
          <div className="lg:col-span-5 group">
            <div className="overflow-hidden rounded-md border-2 border-academy-gold shadow-lg">
              <AcademyImage
                src={IMAGES.sportsHighlight}
                alt={ASSET_INVENTORY.sportsHighlight.alt}
                slotLabel={ASSET_INVENTORY.sportsHighlight.slotLabel}
                isIllustrative={false}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Sports Filter */}
      <ScrollReveal>
        <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filter sports and fitness areas"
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
                All Areas
              </button>
              <button
                type="button"
                onClick={() => setFilter('teams')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'teams'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Sports &amp; Competitions
              </button>
              <button
                type="button"
                onClick={() => setFilter('fitness')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  filter === 'fitness'
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-secondary-container'
                }`}
              >
                Physical Training
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/athletics')}
              className="text-light-secondary hover:underline font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Back to Athletics Overview
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleCards.map((card) => (
              <article
                key={card.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:border-light-secondary"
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

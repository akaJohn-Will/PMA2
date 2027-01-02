import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { TrainingVideoCard } from '../components/TrainingVideoCard';
import {
  ASSET_INVENTORY,
  IMAGES,
  MARINE_ENGINEERING_PROGRESSION,
  NAUTICAL_DECK_PROGRESSION,
  RoutePath,
  TRAINING_VIDEOS,
} from '../data/pmaData';

interface SeaYearPageProps {
  onNavigate: (to: RoutePath) => void;
}

const SEA_TRAINING_FACTS = [
  { value: 'No', label: 'PMA-Owned Training Ships (Uses External Partners)' },
  { value: 'STCW', label: 'Regulatory Sea-Service Competency Framework' },
  { value: 'Verify', label: 'Confirm Current PNSC & KPT Arrangements' },
];

type CareerTab = 'deck' | 'engineering';

export function SeaYearPage({ onNavigate }: SeaYearPageProps) {
  const [careerTab, setCareerTab] = useState<CareerTab>('deck');

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Training & Career Progression' }]}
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
            <div className="flex flex-wrap gap-3 pt-gutter-sm">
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
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('career-progression')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm border border-light-primary-container text-light-primary-container hover:bg-light-surface-container font-label text-label-lg transition-colors cursor-pointer"
              >
                Career Progression
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <AcademyImage
              src={IMAGES.shipboardTraining}
              alt={ASSET_INVENTORY.shipboardTraining.alt}
              slotLabel={ASSET_INVENTORY.shipboardTraining.slotLabel}
              isIllustrative={false}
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

      {/* Merchant Navy Career Progression Tabs */}
      <section
        id="career-progression"
        className="scroll-mt-28 py-section-lg bg-white border-b border-light-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
                Pathway Overview
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-0.5">
                Merchant Navy Career Progression
              </h2>
            </div>
            <div
              role="tablist"
              aria-label="Merchant Navy Career Progression tracks"
              className="flex gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={careerTab === 'deck'}
                onClick={() => setCareerTab('deck')}
                className={`px-4 py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer border ${
                  careerTab === 'deck'
                    ? 'bg-light-primary-container text-white border-light-primary-container'
                    : 'bg-white text-light-primary-container border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                Nautical Deck
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={careerTab === 'engineering'}
                onClick={() => setCareerTab('engineering')}
                className={`px-4 py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer border ${
                  careerTab === 'engineering'
                    ? 'bg-light-primary-container text-white border-light-primary-container'
                    : 'bg-white text-light-primary-container border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                Marine Engineering
              </button>
            </div>
          </div>

          {careerTab === 'deck' ? (
            <div className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter-md">
                {NAUTICAL_DECK_PROGRESSION.map((step) => (
                  <article
                    key={step.rank}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-2"
                  >
                    <span className="w-8 h-8 rounded-full bg-light-primary-container text-academy-gold font-headline text-title-md flex items-center justify-center tabular-nums">
                      {step.rank}
                    </span>
                    <h3 className="font-headline text-title-md text-light-primary-container">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {step.summary}
                    </p>
                  </article>
                ))}
              </div>
              <p className="font-body text-body-sm text-slate-600 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-3.5">
                <strong>Progression Note:</strong> Advancement between ranks requires applicable
                qualifying sea service, statutory examinations, and Certificates of Competency
                (CoC) issued under STCW and relevant maritime administration regulations.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter-md">
                {MARINE_ENGINEERING_PROGRESSION.map((step) => (
                  <article
                    key={step.rank}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-2"
                  >
                    <span className="w-8 h-8 rounded-full bg-light-primary-container text-academy-gold font-headline text-title-md flex items-center justify-center tabular-nums">
                      {step.rank}
                    </span>
                    <h3 className="font-headline text-title-md text-light-primary-container">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {step.summary}
                    </p>
                  </article>
                ))}
              </div>
              <p className="font-body text-body-sm text-slate-600 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-3.5">
                <strong>STCW Certification Note:</strong> Operational-level ranks (Fourth &amp;
                Third Engineer) align with <strong>STCW Regulation III/1 (OICEW)</strong>, while
                management-level ranks (Second &amp; Chief Engineer) align with{' '}
                <strong>STCW Regulation III/2</strong>. Advancement requires qualifying sea
                service, modular safety endorsements, and Mercantile Marine Department (MMD)
                Certificates of Competency (CoC) exams.
              </p>
            </div>
          )}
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

      {/* Practical Training Videos */}
      <section
        id="training-videos"
        className="scroll-mt-28 py-section-lg bg-white border-t border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-1.5 max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
              Pakistan Marine Academy · Video Highlights
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              Practical Training in Action
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Watch cadets completing mandatory sea survival, bridge simulation, and firefighting
              drills. Select any video below to play inline.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {TRAINING_VIDEOS.map((vid) => (
              <TrainingVideoCard
                key={vid.id}
                title={vid.title}
                categoryLabel={vid.categoryLabel}
                description={vid.description}
                youtubeId={vid.youtubeId}
                posterUrl={vid.posterUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ACADEMIC_PROGRAMS, ASSET_INVENTORY, IMAGES, RoutePath } from '../data/pmaData';

interface ProgramsPageProps {
  onNavigate: (to: RoutePath) => void;
}

type TrackFilter = 'all' | 'nautical' | 'engineering' | 'rating' | 'post-sea';

export function ProgramsPage({ onNavigate }: ProgramsPageProps) {
  const [filter, setFilter] = useState<TrackFilter>('all');

  const visiblePrograms =
    filter === 'all' ? ACADEMIC_PROGRAMS : ACADEMIC_PROGRAMS.filter((p) => p.track === filter);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Academics', to: '/academics' },
          { label: 'Programs & Course Guide' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <div>
            <h1 className="font-headline text-display-md text-light-primary-container">
              Programs &amp; Course Guide
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-1">
              Pre-sea Cadet Associate Degrees (Nautical Science &amp; Marine Engineering), separate
              General Purpose-III (GP-III) training, and post-sea STCW courses.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter programs by track">
            {(
              [
                { id: 'all', label: 'All Programs' },
                { id: 'nautical', label: 'Nautical Science' },
                { id: 'engineering', label: 'Marine Engineering' },
                { id: 'rating', label: 'GP-III' },
                { id: 'post-sea', label: 'Post-Sea' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === btn.id
                    ? 'bg-light-primary-container text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {visiblePrograms.map((prog) => (
            <article
              key={prog.id}
              id={prog.id}
              className="scroll-mt-28 h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-label-md text-light-secondary">
                    {prog.credential}
                  </span>
                  <span
                    className="material-symbols-outlined text-light-secondary shrink-0"
                    aria-hidden="true"
                  >
                    {prog.icon}
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-light-primary-container">
                  {prog.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {prog.catalogDesc}
                </p>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-3 text-body-sm flex flex-col gap-1">
                  <p className="text-light-on-surface">
                    <strong>Eligibility Reference:</strong> {prog.eligibilitySummary}
                  </p>
                  <p className="text-light-secondary font-semibold">{prog.admissionsScopeNote}</p>
                </div>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant font-label text-label-sm text-light-tertiary">
                {prog.durationMeta}
              </div>
            </article>
          ))}
        </div>

        {/* Short & Mandatory Courses Placeholder */}
        <div
          id="short-courses"
          className="scroll-mt-28 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-2"
        >
          <span className="font-mono text-label-md text-light-secondary uppercase tracking-wider">
            Seamen Training Wing (STW) · Editable Placeholder
          </span>
          <h2 className="font-headline text-headline-md text-light-primary-container">
            Short &amp; Mandatory Courses
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Placeholder for verified short STCW mandatory safety, competency, and refresher courses
            delivered by the Seamen Training Wing. Exact course titles, durations, fees, and
            schedules are not fabricated here.
          </p>
          <p className="font-body text-body-sm text-light-tertiary font-semibold">
            [PMA confirmation required: Official short and mandatory STCW course catalog and active
            schedule.]
          </p>
        </div>

        {/* Academic Library & Course Downloads */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mt-gutter-md">
          <div className="lg:col-span-5">
            <AcademyImage
              src={IMAGES.libraryResources}
              alt={ASSET_INVENTORY.libraryResources.alt}
              slotLabel={ASSET_INVENTORY.libraryResources.slotLabel}
              isIllustrative={false}
              className="w-full h-72 lg:h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-center gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-primary-container">
              Maritime Library &amp; Syllabus Outlines
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Pakistan Marine Academy maintains a maritime library supporting cadets and seafarers.
              Official detailed syllabi and course brochures will be linked in the Downloads section
              once authorized documents are provided.
            </p>
            <div className="pt-gutter-sm flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/downloads')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                View Downloads
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm border border-light-outline-variant text-light-primary-container hover:bg-light-surface-container font-label text-label-lg transition-colors cursor-pointer"
              >
                Cadet Admission Steps
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

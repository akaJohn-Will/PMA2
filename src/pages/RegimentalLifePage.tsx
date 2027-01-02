import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { useSiteData } from '../context/SiteDataContext';
import {
  ASSET_INVENTORY,
  IMAGES,
  RoutePath,
  ScheduleCategory,
} from '../data/pmaData';

interface RegimentalLifePageProps {
  onNavigate: (to: RoutePath, sectionId?: string) => void;
}

const SCHEDULE_FILTERS: Array<'All' | ScheduleCategory> = [
  'All',
  'PT & Drill',
  'Routine',
  'Academics',
  'Practical',
  'Sports',
  'Study',
];

export function RegimentalLifePage({ onNavigate }: RegimentalLifePageProps) {
  const { houses, dailySchedule } = useSiteData();
  const [expandedSlotId, setExpandedSlotId] = useState<string | null>(
    dailySchedule[0]?.id ?? null
  );
  const [categoryFilter, setCategoryFilter] = useState<'All' | ScheduleCategory>('All');

  const orderedSchedule = useMemo(() => {
    const sorted = [...dailySchedule].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
    if (categoryFilter === 'All') return sorted;
    return sorted.filter((slot) => slot.category === categoryFilter);
  }, [dailySchedule, categoryFilter]);

  const toggleSlot = (id: string) => {
    setExpandedSlotId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Cadet Life' }]}
        onNavigate={onNavigate}
      />

      {/* Subsection 1: Life at PMA Hero */}
      <section
        id="life-at-pma"
        className="scroll-mt-28 py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
              Cadet Life · 3 Subsections
            </span>
            <h1 className="font-headline text-display-md text-light-primary-container">
              Life at PMA
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Life at Pakistan Marine Academy centers on disciplined residential training, teamwork
              across cadet houses, physical readiness, and academic commitment at the Hawksbay Road
              campus, Karachi.
            </p>
            <div className="flex flex-wrap gap-3 pt-gutter-sm">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('daily-schedule')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="px-gutter-lg py-2.5 bg-light-primary-container text-white hover:bg-light-primary font-label text-label-md transition-colors cursor-pointer"
              >
                Daily Schedule
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('cadet-houses')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="px-gutter-lg py-2.5 border border-light-primary-container text-light-primary-container hover:bg-light-surface-container font-label text-label-md transition-colors cursor-pointer"
              >
                Cadet Houses
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/regimental-life/honor-board')}
                className="inline-flex items-center gap-1.5 px-gutter-lg py-2.5 bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-md transition-colors cursor-pointer"
              >
                <span>Cadet Rewards &amp; Leadership</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 group">
            <div className="overflow-hidden rounded-md border border-light-outline-variant shadow-sm">
              <AcademyImage
                src={IMAGES.cadetFormation}
                alt={ASSET_INVENTORY.cadetFormation.alt}
                slotLabel={ASSET_INVENTORY.cadetFormation.slotLabel}
                isIllustrative={false}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline / Daily Schedule with Category Filters */}
      <section
        id="daily-schedule"
        className="scroll-mt-28 py-section-lg bg-light-surface border-b border-light-outline-variant"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-3">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-sm">
                Illustrative Proposed Schedule — Awaiting Official PMA Timings
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-2">
                Typical Daily Schedule
              </h2>
            </div>
            <p className="font-body text-xs text-light-on-surface-variant">
              Filter by activity or click any block to expand details. Editable in Admin CMS.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter daily schedule by category"
          >
            {SCHEDULE_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-sm text-xs font-label border transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#0B2D63] text-white border-[#0B2D63]'
                    : 'bg-white text-[#0B2D63] border-light-outline-variant hover:border-[#0B2D63]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-[#0B2D63]/20 flex flex-col gap-3">
            {orderedSchedule.length === 0 ? (
              <div className="bg-white border border-light-outline-variant rounded-md p-6 text-sm text-slate-600">
                No schedule periods match &ldquo;{categoryFilter}&rdquo;.
              </div>
            ) : (
              orderedSchedule.map((slot) => {
                const isOpen = expandedSlotId === slot.id;
                const timeDisplay =
                  slot.startTime && slot.endTime
                    ? `${slot.startTime} – ${slot.endTime}`
                    : slot.time;
                return (
                  <div key={slot.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`w-3 h-3 rounded-full absolute -left-[31px] sm:-left-[39px] top-5 border-2 border-white ${
                        isOpen ? 'bg-academy-gold' : 'bg-[#0B2D63]'
                      }`}
                    />
                    <div className="border border-light-outline-variant rounded-md bg-white overflow-hidden shadow-xs">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleSlot(slot.id)}
                        className="w-full text-left px-gutter-lg py-4 flex items-center justify-between gap-4 hover:bg-light-surface-container-low transition-colors cursor-pointer"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 min-w-0">
                          <span className="font-mono text-xs sm:text-sm text-maritime-accent font-semibold shrink-0 tabular-nums">
                            {timeDisplay}
                          </span>
                          {slot.category && (
                            <span className="self-start sm:self-auto font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-light-surface-container text-[#0B2D63] border border-light-outline-variant">
                              {slot.category}
                            </span>
                          )}
                          <span className="font-headline text-title-md text-light-primary-container">
                            {slot.title}
                          </span>
                        </div>
                        <span
                          className={`material-symbols-outlined text-light-primary-container shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                            className="overflow-hidden bg-light-surface-container-low border-t border-light-outline-variant/60"
                          >
                            <p className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface-variant">
                              {slot.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Subsection 2: Cadet Houses (6 houses with honest placeholder media slots) */}
      <section
        id="cadet-houses"
        className="scroll-mt-28 py-section-lg bg-white border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="border-b border-light-outline-variant pb-3">
            <span className="font-mono text-xs uppercase tracking-wider text-light-secondary">
              Residential Divisions · Editable
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary-container mt-0.5">
              Cadet Houses
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1 max-w-3xl">
              Current editable house directory ({houses.length} residential houses). Authentic
              photographs of individual house buildings have not yet been supplied — unrelated
              posters and Quaid Block images are deliberately excluded rather than mislabelled.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            {houses.map((house) => (
              <article
                key={house.name}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col"
              >
                <div className="h-36 bg-[#0B2D63]/5 border-b border-dashed border-slate-300 flex flex-col items-center justify-center gap-1.5 text-center px-4">
                  <span
                    className="material-symbols-outlined text-3xl text-[#0B2D63]/40"
                    aria-hidden="true"
                  >
                    photo_camera
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-600">
                    Awaiting Authentic House Photo
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-light-secondary">
                    {house.status}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-primary-container">
                    {house.name}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{house.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subsection 3: Link to Cadet Rewards & Leadership */}
      <section className="py-section bg-light-primary-container text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-academy-gold-soft">
              Independent Subsection
            </span>
            <h2 className="font-headline text-headline-md text-white mt-1">
              Cadet Rewards &amp; Leadership
            </h2>
            <p className="font-body text-body-md text-white/85 mt-1">
              Dedicated editable section for verified cadet appointments, leadership roles, drill
              trophies, awards, and achievements at Pakistan Marine Academy.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/regimental-life/honor-board')}
            className="px-gutter-lg py-3 bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            Open Cadet Rewards &amp; Leadership →
          </button>
        </div>
      </section>
    </div>
  );
}

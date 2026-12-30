import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { useSiteData } from '../context/SiteDataContext';
import { ASSET_INVENTORY, IMAGES, RoutePath } from '../data/pmaData';

interface RegimentalLifePageProps {
  onNavigate: (to: RoutePath, sectionId?: string) => void;
}

export function RegimentalLifePage({ onNavigate }: RegimentalLifePageProps) {
  const { houses, dailySchedule } = useSiteData();
  const [expandedSlotId, setExpandedSlotId] = useState<string | null>(
    dailySchedule[0]?.id ?? null
  );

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
                <span>Cadet Leadership &amp; Recognition</span>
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
                isIllustrative
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Daily Schedule Accordion (Illustrative until official timings supplied) */}
      <section
        id="daily-schedule"
        className="scroll-mt-28 py-section-lg bg-light-surface border-b border-light-outline-variant"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-3">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-sm">
                Illustrative Schedule — Awaiting Official PMA Timings
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-2">
                Typical Daily Schedule
              </h2>
            </div>
            <p className="font-body text-xs text-light-on-surface-variant">
              Tap any period to expand or collapse details. Editable via Admin CMS.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant border border-light-outline-variant rounded-md bg-white overflow-hidden">
            {dailySchedule.map((slot) => {
              const isOpen = expandedSlotId === slot.id;
              return (
                <div key={slot.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleSlot(slot.id)}
                    className="w-full text-left px-gutter-lg py-4 flex items-center justify-between gap-4 hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5 min-w-0">
                      <span className="font-mono text-xs sm:text-sm text-maritime-accent font-semibold shrink-0 tabular-nums">
                        {slot.time}
                      </span>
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
              );
            })}
          </div>
        </div>
      </section>

      {/* Subsection 2: Cadet Houses (Editable List) */}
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
              Current editable house directory ({houses.length} entries). Confirm official house
              names, spellings, colours, and histories directly with Pakistan Marine Academy.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            {houses.map((house) => (
              <article
                key={house.name}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-light-secondary">
                  {house.status}
                </span>
                <h3 className="font-headline text-title-lg text-light-primary-container">
                  {house.name}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{house.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subsection 3: Link to Cadet Leadership & Recognition */}
      <section className="py-section bg-light-primary-container text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-academy-gold-soft">
              Independent Subsection
            </span>
            <h2 className="font-headline text-headline-md text-white mt-1">
              Cadet Leadership &amp; Recognition
            </h2>
            <p className="font-body text-body-md text-white/85 mt-1">
              Dedicated editable section for verified cadet appointments, leadership roles, awards,
              and achievements at Pakistan Marine Academy.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/regimental-life/honor-board')}
            className="px-gutter-lg py-3 bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            Open Leadership &amp; Recognition →
          </button>
        </div>
      </section>
    </div>
  );
}

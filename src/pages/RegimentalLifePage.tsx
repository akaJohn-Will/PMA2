import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  ASSET_INVENTORY,
  CADET_HOUSES,
  DAILY_SCHEDULE,
  IMAGES,
  RoutePath,
} from '../data/pmaData';

interface RegimentalLifePageProps {
  onNavigate: (to: RoutePath) => void;
}

type InfoSection = 'houses' | 'schedule' | 'discipline' | 'leadership' | 'welfare';

const SECTION_DETAILS: Record<
  Exclude<InfoSection, 'schedule' | 'houses'>,
  { title: string; body: string; highlights: string[] }
> = {
  discipline: {
    title: 'Discipline, Uniforms & Routine',
    body: 'Training at Pakistan Marine Academy follows a structured residential routine modeled on maritime discipline, including uniforms, drill, academic classes, laboratory sessions, and physical fitness. Specific standing orders and dress regulations require verification with PMA.',
    highlights: [
      '[PMA confirmation required] Official standing orders and cadet code of conduct.',
      '[PMA confirmation required] Official uniform types and issue schedule.',
      '[PMA confirmation required] Current campus leave and visitor policies.',
    ],
  },
  leadership: {
    title: 'Cadet Leadership Roles',
    body: 'Public records indicate cadets are organized within residential divisions/houses led by cadet appointments such as Cadet Captains under an overall Chief Cadet Captain. Confirm exact current titles and appointment criteria with PMA.',
    highlights: [
      'House/division-level cadet leadership (verify exact titles with PMA).',
      'Overall cadet representation through senior cadet appointments.',
      'Structured coordination between cadets and Academy instructional staff.',
    ],
  },
  welfare: {
    title: 'Campus Health, Accommodation & Welfare',
    body: 'Public records note residential cadet hostels, mess facilities, a campus medical centre, and a mosque on the Hawksbay Road campus. Detailed capacities and service hours require PMA confirmation.',
    highlights: [
      'Residential cadet accommodation organized by division/house.',
      'On-campus medical centre supporting routine cadet health needs.',
      'Mosque and communal dining/mess facilities on site.',
    ],
  },
};

export function RegimentalLifePage({ onNavigate }: RegimentalLifePageProps) {
  const [active, setActive] = useState<InfoSection>('houses');

  const navItems: { id: InfoSection; label: string }[] = [
    { id: 'houses', label: 'Cadet Houses' },
    { id: 'schedule', label: 'Daily Routine (Editable)' },
    { id: 'discipline', label: 'Discipline & Uniforms' },
    { id: 'leadership', label: 'Cadet Leadership' },
    { id: 'welfare', label: 'Accommodation & Health' },
  ];

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Cadet Life' }]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section id="overview" className="scroll-mt-28 py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">
              Cadet Life
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Life at Pakistan Marine Academy centers on disciplined residential training, teamwork
              across cadet houses, physical readiness, and academic commitment at the Karachi
              campus. No unverified ceremonies, traditions, or daily timings are fabricated on this
              concept page.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/regimental-life/honor-board')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-all duration-300 cursor-pointer"
              >
                Cadet Awards &amp; Leadership
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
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

      {/* Sidebar + Content */}
      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-primary-container border-b border-light-outline-variant pb-2">
            In This Section
          </h2>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className={`text-left px-2.5 py-2 rounded-sm transition-colors cursor-pointer ${
                  active === item.id
                    ? 'bg-light-surface-container text-light-primary-container font-label text-label-md'
                    : 'text-light-on-surface hover:bg-light-surface-container font-body text-body-sm'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('/regimental-life/honor-board')}
              className="text-left px-2.5 py-2 rounded-sm text-light-secondary hover:bg-light-surface-container font-label text-label-md cursor-pointer mt-1 border-t border-light-outline-variant pt-3"
            >
              Cadet Awards &amp; Leadership →
            </button>
          </nav>
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-gutter-md">
          {active === 'houses' ? (
            <div id="houses" className="scroll-mt-28 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                Cadet Houses / Divisions (Editable List)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Public records report five divisions (Jinnah, Iqbal, Qasim, Tippu, Jauhar). Liaqat
                is an additional house name supplied by the project owner. Confirm official house
                names, spellings, count, colours, and histories directly with PMA.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                {CADET_HOUSES.map((house) => (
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
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {house.note}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ) : active === 'schedule' ? (
            <>
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                Daily Routine Template (Awaiting Official PMA Timings)
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Exact official wake-up, parade, class, and study timings are not fabricated here.
                Edit <span className="font-mono">DAILY_SCHEDULE</span> in{' '}
                <span className="font-mono">src/data/pmaData.ts</span> once verified with PMA.
              </p>
              <div className="overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-light-primary-container text-light-on-primary">
                      <th className="px-gutter-lg py-3 font-label text-label-lg w-40">Time Slot</th>
                      <th className="px-gutter-lg py-3 font-label text-label-lg">
                        Activity / Placeholder
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {DAILY_SCHEDULE.map((row) => (
                      <tr key={row.time} className="hover:bg-light-surface-container-low">
                        <td className="px-gutter-lg py-3 font-mono text-mono-md text-light-primary-container tabular-nums">
                          {row.time}
                        </td>
                        <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface">
                          {row.task}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                {SECTION_DETAILS[active].title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {SECTION_DETAILS[active].body}
              </p>
              <ul className="flex flex-col divide-y divide-light-outline-variant pt-2">
                {SECTION_DETAILS[active].highlights.map((h) => (
                  <li
                    key={h}
                    className="py-3 flex items-start gap-3 font-body text-body-md text-light-on-surface"
                  >
                    <span
                      className="material-symbols-outlined text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      info
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Anchored Cadet Support & Standards Summary (Uniforms, Health, Counselling) */}
      <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <article
            id="uniforms"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
          >
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Cadet Uniforms
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Placeholder for official PMA cadet dress codes, ceremonial uniforms, and kit issue
              lists. Do not publish unverified uniform items prior to official confirmation.
            </p>
            <p className="font-body text-[11px] text-light-tertiary font-semibold">
              [PMA confirmation required: Official uniform specifications and kit list.]
            </p>
          </article>
          <article
            id="health"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
          >
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Health Services
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Public records indicate an on-campus medical centre supporting routine cadet health
              needs at Hawksbay Road, Karachi.
            </p>
            <p className="font-body text-[11px] text-light-tertiary font-semibold">
              [PMA confirmation required: Operating hours, clinic staffing, and emergency procedures.]
            </p>
          </article>
          <article
            id="counselling"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
          >
            <h2 className="font-headline text-title-lg text-light-primary-container">
              Counselling &amp; Personal Development
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Placeholder for verified cadet mentoring, academic guidance, and personal development
              support programmes at Pakistan Marine Academy.
            </p>
            <p className="font-body text-[11px] text-light-tertiary font-semibold">
              [PMA confirmation required: Official cadet welfare and counselling services.]
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

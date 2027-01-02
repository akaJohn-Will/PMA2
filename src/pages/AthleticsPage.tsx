import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { ASSET_INVENTORY, IMAGES, RoutePath } from '../data/pmaData';

interface AthleticsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const ATHLETICS_PLACEHOLDERS = [
  { value: 'PT', label: 'Daily Physical Readiness Focus' },
  { value: 'TBD', label: 'Official Sports Count (Verify)' },
  { value: 'TBD', label: 'Grounds & Courts Inventory' },
  { value: 'TBD', label: 'Inter-House Competitions' },
  { value: 'TBD', label: 'Championship Records' },
];

export function AthleticsPage({ onNavigate }: AthleticsPageProps) {
  return (
    <div>
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Athletics' }]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">Athletics</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Physical fitness, stamina, and sportsmanship form an important part of preparing
              cadets for life at sea. Specific official sports teams, tournament achievements, and
              athletic facility specifications at Pakistan Marine Academy are preserved here as
              editable placeholders awaiting confirmation.
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('/athletics/mariners-sports')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-all duration-300 cursor-pointer"
              >
                Sports &amp; Physical Readiness
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 group">
            <div className="overflow-hidden rounded-md border border-light-outline-variant shadow-sm">
              <AcademyImage
                src={IMAGES.athleticsField}
                alt={ASSET_INVENTORY.athleticsField.alt}
                slotLabel={ASSET_INVENTORY.athleticsField.slotLabel}
                isIllustrative={false}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      <ScrollReveal>
        <section className="py-section-lg bg-light-surface-container-low border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <button
              type="button"
              onClick={() => onNavigate('/athletics/mariners-sports')}
              className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <h2 className="font-headline text-title-lg text-light-primary-container">
                Team &amp; Field Sports (Editable)
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                [PMA confirmation required: List officially supported field and court sports, e.g.,
                cricket, football, hockey, basketball, or volleyball, once verified.]
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/athletics/mariners-sports')}
              className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <h2 className="font-headline text-title-lg text-light-primary-container">
                Water Safety &amp; Conditioning
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                [PMA confirmation required: Add verified swimming, PT, and STCW water-safety
                training facilities and schedules.]
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/waterfront/fleet')}
              className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <h2 className="font-headline text-title-lg text-light-primary-container">
                Sports Facilities &amp; Grounds
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                [PMA confirmation required: Add verified gymnasium, grounds, and indoor recreation
                facilities on the Karachi campus.]
              </p>
            </button>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="py-section-lg bg-light-primary-container text-light-on-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-4">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-gutter-lg text-center">
              {ATHLETICS_PLACEHOLDERS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-gutter-md bg-light-primary rounded-md border border-light-secondary flex flex-col gap-1 transition-all duration-300 hover:border-academy-gold"
                >
                  <span className="font-headline text-headline-lg text-academy-gold tabular-nums">
                    {stat.value}
                  </span>
                  <span className="font-body text-body-sm text-light-on-primary-container">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-center font-body text-xs text-white/70">
              Official PMA sports figures are marked TBD until supplied and approved by Academy
              authorities.
            </p>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}

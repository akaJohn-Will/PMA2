import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { PreFooterCta } from '../components/PreFooterCta';
import { ScrollReveal } from '../components/ScrollReveal';
import { TrainingVideoCard } from '../components/TrainingVideoCard';
import { AppDestination, FACILITIES_SECTIONS, TRAINING_VIDEOS } from '../data/pmaData';

interface FacilitiesPageProps {
  onNavigate: (to: AppDestination, sectionId?: string) => void;
}

export function FacilitiesPage({ onNavigate }: FacilitiesPageProps) {
  return (
    <div>
      <section className="bg-light-primary text-light-on-primary py-section-lg border-b-4 border-academy-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Facilities' }]}
            onNavigate={onNavigate}
          />
          <h1 className="font-headline text-display-md text-light-on-primary">
            Campus &amp; Training Facilities
          </h1>
          <p className="font-body text-body-lg text-light-on-primary-container max-w-3xl">
            Shore-based residential, simulator, workshop, academic, sports, and medical support
            infrastructure at Pakistan Marine Academy, Hawksbay Road, Karachi. PMA does{' '}
            <strong>not</strong> own or operate a training-ship fleet.
          </p>
        </div>
      </section>

      <section className="py-section bg-white border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-wrap gap-2">
          {FACILITIES_SECTIONS.map((fac) => (
            <button
              key={fac.id}
              type="button"
              onClick={() =>
                document.getElementById(fac.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary text-light-primary font-label text-label-md transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {fac.icon}
              </span>
              {fac.title}
            </button>
          ))}
        </div>
      </section>

      <div className="py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-section">
          {FACILITIES_SECTIONS.map((fac, idx) => {
            const matchedVideo = TRAINING_VIDEOS.find((v) => v.facilitySectionId === fac.id);
            return (
              <ScrollReveal key={fac.id}>
                <section
                  id={fac.id}
                  className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'} bg-[#0B2D63]`}
                  >
                    <AcademyImage
                      src={fac.image}
                      alt={fac.imageAlt}
                      slotLabel={fac.title}
                      isIllustrative={false}
                      className="w-full h-64 lg:h-full min-h-[260px] object-cover object-center"
                    />
                  </div>
                  <div
                    className={`lg:col-span-7 ${
                      idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    } p-gutter-xl flex flex-col justify-center gap-gutter-sm`}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-wider text-light-secondary">
                      {fac.kicker}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="material-symbols-outlined text-2xl text-academy-gold"
                        aria-hidden="true"
                      >
                        {fac.icon}
                      </span>
                      <h2 className="font-headline text-headline-md text-light-primary">
                        {fac.title}
                      </h2>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {fac.description}
                    </p>
                    <p className="font-body text-body-sm text-light-tertiary bg-[#FFF9E6] border border-academy-gold/40 rounded-sm px-3 py-2">
                      <strong>Verification Note:</strong> {fac.verificationNote}
                    </p>
                    {matchedVideo && (
                      <div className="pt-2">
                        <TrainingVideoCard
                          title={matchedVideo.title}
                          categoryLabel={matchedVideo.categoryLabel}
                          description={matchedVideo.description}
                          youtubeId={matchedVideo.youtubeId}
                          posterUrl={matchedVideo.posterUrl}
                          compact
                        />
                        <p className="font-body text-[12px] text-light-on-surface-variant mt-1.5">
                          Watch: <strong className="text-light-primary">{matchedVideo.title}</strong> —{' '}
                          {matchedVideo.description}
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}

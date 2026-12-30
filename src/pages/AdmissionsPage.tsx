import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  ADMISSION_STEPS,
  ASSET_INVENTORY,
  GP_III_ADMISSIONS_NOTICE,
  IMAGES,
  NTS_TEST_CENTRES,
  PET_INTERVIEW_STAGE,
  RoutePath,
  SITE_CONFIG,
} from '../data/pmaData';

interface AdmissionsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const ADMISSIONS_STATS = [
  { value: '2', label: 'Cadet Degree Streams (Nautical & Marine Eng.)' },
  { value: 'NTS', label: 'Entrance Examination Body' },
  { value: '1.5–2 Wks', label: 'Approx. Roll-Number Slip Window*' },
  { value: 'Separate', label: 'GP-III Admission Procedure' },
];

export function AdmissionsPage({ onNavigate }: AdmissionsPageProps) {
  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Admissions' }]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section className="py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-md text-light-primary-container">
              Admissions
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              The primary admission sequence outlined on this page applies specifically to{' '}
              <strong className="text-light-on-surface">Cadet Nautical Science</strong> and{' '}
              <strong className="text-light-on-surface">Cadet Marine Engineering</strong>. It does
              not automatically apply to the General Purpose-III (GP-III) rating program.
            </p>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <p className="font-label text-label-lg text-light-primary-container">
                Important Schedule Verification Notice
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Intake dates, application deadlines, and eligibility criteria vary by batch. Always
                confirm the active circular on{' '}
                <a
                  href={SITE_CONFIG.officialWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary underline"
                >
                  pakistanmarineacademy.edu.pk
                </a>{' '}
                and{' '}
                <a
                  href={SITE_CONFIG.ntsWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary underline"
                >
                  nts.org.pk
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-gutter-md pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="px-gutter-lg py-3 rounded-sm bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-lg transition-colors cursor-pointer"
              >
                Open 8-Step Checklist &amp; PET Stage
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/apply')}
                className="px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Forms &amp; Inquiry
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <AcademyImage
              src={IMAGES.graduationCadets}
              alt={ASSET_INVENTORY.graduationCadets.alt}
              slotLabel={ASSET_INVENTORY.graduationCadets.slotLabel}
              isIllustrative
              className="w-full h-80 object-cover rounded-md border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Content + Sidebar: 8 Steps to Admission (PET REMOVED from 8-step block) */}
      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-primary-container border-b border-light-outline-variant pb-2">
            In This Section
          </h2>
          <nav className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => onNavigate('/admissions/steps')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-primary-container font-label text-label-md cursor-pointer"
            >
              The 8 Steps to Admission
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/steps')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
            >
              PET &amp; Interview (Separate Stage)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/academics/programs')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
            >
              Academic Eligibility &amp; Programs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/apply')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
            >
              Application Forms &amp; NTS Link
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/downloads')}
              className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface font-body text-body-sm cursor-pointer"
            >
              Merit Lists &amp; Downloads
            </button>
          </nav>
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-gutter-xl">
          {/* Existing 8 Steps Layout — PET deliberately excluded */}
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-lg text-light-primary-container">
                  The 8 Steps To Admission
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  Cadet Nautical Science &amp; Cadet Marine Engineering · Physical Efficiency Test
                  (PET) &amp; Interview are presented separately below.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer"
              >
                Track Your Progress →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
              {ADMISSION_STEPS.map((step) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => onNavigate('/admissions/steps')}
                  className="text-left h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded-md p-gutter-lg flex items-start gap-gutter-md transition-colors cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-full bg-light-primary-container text-academy-gold font-headline text-title-md flex items-center justify-center shrink-0 tabular-nums">
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-title-lg text-light-primary-container">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {step.overviewDesc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* SEPARATE Selection Stage: PET & Interview */}
          <div className="bg-light-surface-container-low border-l-4 border-maritime-accent border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-maritime-accent uppercase tracking-wider">
              {PET_INTERVIEW_STAGE.appliesTo}
            </span>
            <h2 className="font-headline text-headline-md text-light-primary-container">
              {PET_INTERVIEW_STAGE.heading}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {PET_INTERVIEW_STAGE.summary}
            </p>
            <p className="font-label text-label-md text-light-primary-container">
              {PET_INTERVIEW_STAGE.priorityNotice}
            </p>
          </div>

          {/* NTS Test Centres + Separate GP-III Notice */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-primary-container">
                NTS Entrance Examination Centres
              </h3>
              <p className="font-body text-body-sm text-light-primary-container font-semibold">
                {NTS_TEST_CENTRES.placeholderNotice}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {NTS_TEST_CENTRES.historicalReferenceNote}
              </p>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-primary-container">
                {GP_III_ADMISSIONS_NOTICE.heading}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {GP_III_ADMISSIONS_NOTICE.summary}
              </p>
              <p className="font-body text-body-sm text-light-primary-container font-semibold">
                {GP_III_ADMISSIONS_NOTICE.status}
              </p>
            </div>
          </div>

          {/* Requested Additional Subsections: Eligibility, Medical, Scholarships */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <div
              id="eligibility"
              className="scroll-mt-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
            >
              <h3 className="font-headline text-title-md text-light-primary-container">
                Eligibility Criteria
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                For Cadet Nautical Science &amp; Marine Engineering: unmarried male Pakistani
                citizens meeting FSc Pre-Engineering / A-Level equivalent (Physics, Chemistry,
                Mathematics) and age requirements in the active circular. GP-III criteria are
                separate.
              </p>
              <p className="font-body text-[11px] text-light-tertiary font-semibold">
                [PMA confirmation required: Exact current age cutoffs and minimum marks.]
              </p>
            </div>

            <div
              id="medical"
              className="scroll-mt-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
            >
              <h3 className="font-headline text-title-md text-light-primary-container">
                Medical Requirements
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Selected candidates must pass required medical fitness evaluation aligned with
                PMA and STCW maritime standards, including vision/colour vision checks as notified
                for each batch.
              </p>
              <p className="font-body text-[11px] text-light-tertiary font-semibold">
                [PMA confirmation required: Approved medical centres and detailed fitness standards.]
              </p>
            </div>

            <div
              id="scholarships"
              className="scroll-mt-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2"
            >
              <h3 className="font-headline text-title-md text-light-primary-container">
                Scholarships &amp; Financial Assistance
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                No scholarship schemes, stipends, or financial aid packages are invented in this
                concept website.
              </p>
              <p className="font-body text-[11px] text-light-tertiary font-semibold">
                [PMA confirmation required: Official tuition schedule, scholarships, or financial
                assistance policies, if any.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-section-lg bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg text-center">
            {ADMISSIONS_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-gutter-md bg-light-primary rounded-md border border-light-secondary flex flex-col gap-1"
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
          <p className="text-center font-body text-xs text-white/70">
            *Roll-number slip timing of approximately 1.5–2 weeks prior to the exam is an
            owner-supplied approximate timeline, not a guaranteed official rule.
          </p>
        </div>
      </section>
    </div>
  );
}

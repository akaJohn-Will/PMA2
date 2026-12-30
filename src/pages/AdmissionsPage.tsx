import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { EligibilityChecker } from '../components/EligibilityChecker';
import { useSiteData } from '../context/SiteDataContext';
import {
  ADMISSION_STEPS,
  ASSET_INVENTORY,
  GP_III_ADMISSIONS_NOTICE,
  IMAGES,
  RoutePath,
} from '../data/pmaData';
import { sanitizeUrl } from '../lib/firebase';

interface AdmissionsPageProps {
  onNavigate: (to: RoutePath, sectionId?: string) => void;
}

const SECTION_LINKS = [
  { id: 'overview', label: 'Admission Overview' },
  { id: 'steps-8', label: '8-Step Sequence (No PET)' },
  { id: 'eligibility', label: 'Eligibility Requirements' },
  { id: 'eligibility-checker', label: 'Eligibility Checker' },
  { id: 'nts-exam', label: 'NTS Entrance Exam' },
  { id: 'test-centres', label: 'Entrance Test Centres' },
  { id: 'medical', label: 'Medical Examination' },
  { id: 'pet', label: 'Physical Efficiency Test (PET)' },
  { id: 'interview', label: 'Interview' },
  { id: 'merit-list', label: 'Merit List' },
  { id: 'joining', label: 'Joining Instructions' },
  { id: 'prospectus', label: 'Prospectus Download' },
];

export function AdmissionsPage({ onNavigate }: AdmissionsPageProps) {
  const { admissionCycle, siteConfig } = useSiteData();
  const safeOfficialUrl =
    sanitizeUrl(siteConfig.officialWebsiteUrl) || 'https://pakistanmarineacademy.edu.pk/';
  const safeNtsUrl = sanitizeUrl(siteConfig.ntsWebsiteUrl) || 'https://www.nts.org.pk/';
  const safeProspectusUrl = sanitizeUrl(admissionCycle.prospectus.pdfUrl);
  const safeApplyUrl = sanitizeUrl(admissionCycle.applicationUrl);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const admissionStats = [
    { value: '2', label: 'Cadet Degree Streams (Nautical & Marine Eng.)' },
    { value: String(admissionCycle.ntsCentres.length), label: 'Confirmed NTS Test Centres' },
    { value: '4', label: 'PET Fitness Exercises' },
    { value: 'Separate', label: 'GP-III Admission Procedure' },
  ];

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Admissions' }]}
        onNavigate={onNavigate}
      />

      {/* Section 1: Admission Overview Hero */}
      <section
        id="overview"
        className="scroll-mt-28 py-section-lg bg-light-surface-container-lowest border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider px-2.5 py-1 rounded-sm bg-light-primary-container text-academy-gold-soft">
                {admissionCycle.cycleName}
              </span>
              <span
                className={`font-mono text-xs uppercase tracking-wider px-2.5 py-1 rounded-sm ${
                  admissionCycle.applicationStatus === 'OPEN'
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    : admissionCycle.applicationStatus === 'UPCOMING'
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                Status: {admissionCycle.applicationStatus}
              </span>
            </div>
            <h1 className="font-headline text-display-md text-light-primary-container">
              Admissions
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              The primary admission sequence outlined on this page applies specifically to{' '}
              <strong className="text-light-on-surface">Cadet Nautical Science</strong> and{' '}
              <strong className="text-light-on-surface">Cadet Marine Engineering</strong> (
              {admissionCycle.cadetBatchLabel}). It does not automatically apply to{' '}
              {admissionCycle.gp3BatchLabel}.
            </p>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <p className="font-label text-label-lg text-light-primary-container">
                Official Circular Reference
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Always confirm active intake dates, fees, and eligibility rules directly on{' '}
                <a
                  href={safeOfficialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary underline"
                >
                  pakistanmarineacademy.edu.pk
                </a>{' '}
                and{' '}
                <a
                  href={safeNtsUrl}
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
              {admissionCycle.applicationStatus === 'OPEN' &&
                (safeApplyUrl ? (
                  <a
                    href={safeApplyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-gutter-lg py-3 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-lg uppercase tracking-wide transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Apply via Official Portal</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('/admissions/apply')}
                    className="px-gutter-lg py-3 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-lg uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    Application Portal Status
                  </button>
                ))}
              <button
                type="button"
                onClick={() => scrollTo('eligibility-checker')}
                className="px-gutter-lg py-3 bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                Check Eligibility
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="px-gutter-lg py-3 border border-light-primary-container text-light-primary-container hover:bg-light-surface-container font-label text-label-lg transition-colors cursor-pointer"
              >
                8-Step Checklist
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

      {/* Main Content + Sticky In-Page Navigation */}
      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-primary-container border-b border-light-outline-variant pb-2">
            In This Section
          </h2>
          <nav className="flex flex-col gap-0.5" aria-label="Admissions sections">
            {SECTION_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="text-left px-2.5 py-2 rounded-sm hover:bg-light-surface-container text-light-on-surface hover:text-light-primary-container font-body text-body-sm transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-section">
          {/* 2. Preserved 8-Step Visual Block (PET strictly excluded) */}
          <div id="steps-8" className="scroll-mt-28 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
              <div>
                <h2 className="font-headline text-headline-lg text-light-primary-container">
                  The 8 Steps To Admission
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  Cadet Nautical Science &amp; Cadet Marine Engineering · Physical Efficiency Test
                  (PET) is explained separately below.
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

          {/* 3. Eligibility Requirements (clean bullet list above interactive checker) */}
          <section
            id="eligibility"
            className="scroll-mt-28 flex flex-col gap-gutter-md bg-white border border-light-outline-variant rounded-md p-gutter-xl"
          >
            <div className="border-b border-light-outline-variant pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
                {admissionCycle.cadetBatchLabel}
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-0.5">
                Eligibility Requirements
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              General preliminary eligibility summary for Cadet Nautical Science and Cadet Marine
              Engineering. Exact thresholds and equivalences are governed by the official intake
              circular.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {[
                {
                  icon: 'flag',
                  title: 'Nationality',
                  desc: 'Pakistani citizen meeting national documentation requirements.',
                },
                {
                  icon: 'person',
                  title: 'Marital Status',
                  desc: 'Unmarried applicants for Cadet Nautical Science & Marine Engineering.',
                },
                {
                  icon: 'calendar_month',
                  title: `Age Cutoff (${admissionCycle.ageCutoffDate})`,
                  desc: `Domicile-based age rule (${admissionCycle.eligibilityRules.cadetStandardMaxAge} yrs standard / ${admissionCycle.eligibilityRules.cadetDesignatedMaxAge} yrs designated-area domiciles; ${
                    admissionCycle.eligibilityRules.cadetAgeRuleConfirmed
                      ? 'confirmed in cycle rules'
                      : 'awaiting official circular confirmation'
                  }).`,
                },
                {
                  icon: 'school',
                  title: 'Academic Qualification',
                  desc: 'F.Sc Pre-Engineering, A-Level (Maths, Physics, Chemistry), F.Sc Part-I + Hope Certificate, or DAE (subject to active circular verification).',
                },
                {
                  icon: 'visibility',
                  title: 'Color Vision & Fitness',
                  desc: 'Normal color vision and medical fitness meeting PMA / STCW maritime standards.',
                },
                {
                  icon: 'anchor',
                  title: 'Separate GP-III Track',
                  desc: `${admissionCycle.gp3BatchLabel} follows a separate Seamen Training Wing (STW) process — not automatically the Cadet criteria.`,
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 p-3.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant"
                >
                  <span
                    className="material-symbols-outlined text-light-secondary shrink-0 mt-0.5 text-[20px]"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-label text-label-md text-light-primary">{item.title}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Interactive Eligibility Checker */}
          <section id="eligibility-checker" className="scroll-mt-28">
            <EligibilityChecker />
          </section>

          {/* 5. NTS Entrance Examination */}
          <section
            id="nts-exam"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md"
          >
            <h2 className="font-headline text-headline-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              NTS Entrance Examination
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Shortlisted Cadet Program candidates sit the entrance examination conducted by the
              National Testing Service (NTS). Roll-number slips are generally issued approximately
              1.5 to 2 weeks prior to the test date (approximate timeline; the official NTS schedule
              always governs).
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={safeNtsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-light-primary-container text-white hover:bg-light-primary font-label text-label-md transition-colors"
              >
                <span>Visit NTS Portal (nts.org.pk)</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
          </section>

          {/* 6. Entrance Test Centres (10 Confirmed Cities, Auto-Counted) */}
          <section
            id="test-centres"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
              <h2 className="font-headline text-headline-lg text-light-primary-container">
                Entrance Test Centres ({admissionCycle.ntsCentres.length} Cities)
              </h2>
              <span className="font-mono text-xs px-2.5 py-1 rounded-sm bg-light-surface-container text-light-primary-container border border-light-outline-variant">
                Auto-counted from active cycle
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Confirmed NTS examination centre cities configured for {admissionCycle.cycleName}.
              Verify exact venue addresses on your issued NTS roll-number slip.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {admissionCycle.ntsCentres.map((city) => (
                <div
                  key={city}
                  className="px-3 py-2.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-center gap-2 font-label text-label-md text-light-primary-container"
                >
                  <span
                    className="material-symbols-outlined text-maritime-accent text-[18px] shrink-0"
                    aria-hidden="true"
                  >
                    location_city
                  </span>
                  <span className="truncate">{city}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Medical Examination */}
          <section
            id="medical"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-headline-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              Medical Examination
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Candidates who qualify in the NTS entrance examination proceed to mandatory medical
              fitness evaluation aligned with PMA and IMO/STCW maritime standards, including vision
              and color-vision assessment.
            </p>
            <p className="font-body text-xs text-light-tertiary font-semibold">
              [PMA confirmation required: Designated medical centres, detailed eyesight standards,
              and documentation checklist.]
            </p>
          </section>

          {/* 8. Dedicated Physical Efficiency Test (PET) Section (SEPARATE from 8-step block) */}
          <section
            id="pet"
            className="scroll-mt-28 bg-light-surface-container-low border-l-4 border-l-maritime-accent border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
                Separate Selection Stage · Editable Per Cycle
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-0.5">
                Physical Efficiency Test (PET)
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Candidates who pass the required medical examination proceed to the Physical
              Efficiency Test (PET). Standards below apply to {admissionCycle.cycleName} and are
              editable from the administration interface.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {admissionCycle.petStandards.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1.5"
                >
                  <span className="font-headline text-title-lg text-light-primary-container">
                    {item.exercise}
                  </span>
                  <span className="font-label text-label-md text-maritime-accent">
                    {item.requirement}
                  </span>
                  <span className="font-mono text-xs text-slate-600">{item.timeLimit}</span>
                  {item.notes && (
                    <span className="font-body text-[11px] text-slate-500">{item.notes}</span>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* 9. Interview */}
          <section
            id="interview"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-headline-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              Interview
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              The personal interview is usually conducted at the same selection centre as PET, often
              on the same date — or on the following day in some cases. Exact reporting time, venue,
              and required original documents are always governed by the official call letter issued
              by Pakistan Marine Academy.
            </p>
          </section>

          {/* 10. Merit List */}
          <section
            id="merit-list"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-headline-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              Merit List
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Following completion of the NTS examination, medical fitness evaluation, PET, and
              interview stages, Pakistan Marine Academy publishes the final merit list of selected
              candidates through its official channels.
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('/downloads', 'merit-lists')}
                className="text-light-secondary hover:underline font-label text-label-md cursor-pointer"
              >
                Check Merit Lists in Downloads →
              </button>
            </div>
          </section>

          {/* 11. Joining Instructions */}
          <section
            id="joining"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-headline-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              Joining Instructions
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Selected candidates receive official call letters and joining instructions specifying
              reporting dates, original certificates, kit requirements, and fee submission details
              for induction at PMA Karachi.
            </p>
          </section>

          {/* 12. Downloadable Admission Prospectus */}
          <section
            id="prospectus"
            className="scroll-mt-28 bg-white border-2 border-light-primary-container/20 rounded-md p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-light-secondary">
                  Prospectus · {admissionCycle.prospectus.year || 'Active Cycle'}
                </span>
                <h2 className="font-headline text-headline-lg text-light-primary-container mt-0.5">
                  {admissionCycle.prospectus.title}
                </h2>
              </div>
              <span
                className={`px-3 py-1 rounded-sm font-label text-xs uppercase tracking-wide ${
                  admissionCycle.prospectus.available && safeProspectusUrl
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    : 'bg-[#FFF9E6] text-light-tertiary border border-academy-gold/50'
                }`}
              >
                {admissionCycle.prospectus.available && safeProspectusUrl
                  ? 'Available'
                  : 'Awaiting Official PDF'}
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {admissionCycle.prospectus.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              {admissionCycle.prospectus.available && safeProspectusUrl ? (
                <a
                  href={safeProspectusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-md transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    download
                  </span>
                  <span>
                    Download Prospectus PDF
                    {admissionCycle.prospectus.fileSize
                      ? ` (${admissionCycle.prospectus.fileSize})`
                      : ''}
                  </span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-slate-100 text-slate-600 font-label text-label-md border border-slate-200">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    hourglass_empty
                  </span>
                  <span>Awaiting Official PDF</span>
                </span>
              )}
              <button
                type="button"
                onClick={() => onNavigate('/downloads', 'forms')}
                className="text-light-secondary hover:underline font-label text-label-md cursor-pointer"
              >
                View All Downloads →
              </button>
            </div>
          </section>

          {/* Separate GP-III Notice */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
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
      </section>

      {/* Stats Strip */}
      <section className="py-section-lg bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-2 md:grid-cols-4 gap-gutter-lg text-center">
          {admissionStats.map((stat) => (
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
      </section>
    </div>
  );
}

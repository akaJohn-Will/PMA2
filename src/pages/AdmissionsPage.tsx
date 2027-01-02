import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { EligibilityChecker } from '../components/EligibilityChecker';
import { useSiteData } from '../context/SiteDataContext';
import {
  ADMISSION_STAGES,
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
  { id: 'stages-5', label: '5-Stage Overview' },
  { id: 'steps-8', label: '8-Step Admission Process' },
  { id: 'admission-ad', label: '65th Batch Ad Poster' },
  { id: 'eligibility', label: 'Eligibility Requirements' },
  { id: 'eligibility-checker', label: 'Eligibility Checker' },
  { id: 'nts-exam', label: 'NTS Entrance Exam' },
  { id: 'test-centres', label: 'Entrance Test Centres' },
  { id: 'medical', label: 'Medical Examination' },
  { id: 'pet', label: 'PET & Interview' },
  { id: 'merit-list', label: 'Merit List' },
  { id: 'joining', label: 'Joining Instructions' },
  { id: 'prospectus', label: 'Prospectus Download' },
];

export function AdmissionsPage({ onNavigate }: AdmissionsPageProps) {
  const { admissionCycle, siteConfig } = useSiteData();
  const [adZoomOpen, setAdZoomOpen] = useState(false);

  const safeOfficialUrl =
    sanitizeUrl(siteConfig.officialWebsiteUrl) || 'https://pakistanmarineacademy.edu.pk/';
  const safeNtsUrl = sanitizeUrl(siteConfig.ntsWebsiteUrl) || 'https://www.nts.org.pk/';
  const safeProspectusUrl = sanitizeUrl(admissionCycle.prospectus.pdfUrl);
  const safeApplyUrl = sanitizeUrl(admissionCycle.applicationUrl);
  const admissionAdSrc = sanitizeUrl(admissionCycle.admissionAdUrl) || IMAGES.admissionAd65;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const admissionStats = [
    { value: '2', label: 'Cadet Degree Streams (Nautical & Marine Eng.)' },
    { value: String(admissionCycle.ntsCentres.length), label: 'Configured NTS Cities' },
    { value: String(admissionCycle.petStandards.length), label: 'PET Fitness Exercises' },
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
              The canonical 5-stage overview and 8-step process outlined on this page apply
              specifically to <strong className="text-light-on-surface">Cadet Nautical Science</strong>{' '}
              and <strong className="text-light-on-surface">Cadet Marine Engineering</strong> (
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
                    Enquiries &amp; Portal Status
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
              isIllustrative={false}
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
          {/* Canonical 5-Stage Overview Strip */}
          <div id="stages-5" className="scroll-mt-28 flex flex-col gap-gutter-md">
            <div className="border-b border-light-outline-variant pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
                Canonical Selection Flow
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-0.5">
                5-Stage Admission Overview
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {ADMISSION_STAGES.map((stage) => (
                <div
                  key={stage.stage}
                  className="bg-light-primary-container text-white rounded-md p-4 flex flex-col gap-1.5 border border-academy-gold/40"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-academy-gold">
                    Stage {stage.stage}
                  </span>
                  <h3 className="font-headline text-title-md text-white leading-snug">
                    {stage.title}
                  </h3>
                  <p className="font-body text-xs text-white/80">{stage.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Canonical 8-Step Detailed Process */}
          <div id="steps-8" className="scroll-mt-28 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
              <div>
                <h2 className="font-headline text-headline-lg text-light-primary-container">
                  The 8 Steps To Admission
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  Cadet Nautical Science &amp; Cadet Marine Engineering — includes NTS exam,
                  medical screening, PET &amp; Interview (Step 6), and joining acknowledgement (Step
                  8).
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

          {/* Official 65th Batch Admission Advertisement Poster */}
          <section
            id="admission-ad"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-light-outline-variant pb-3">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
                  Reference Poster · Uploaded Official Notice Image
                </span>
                <h2 className="font-headline text-headline-md text-light-primary-container mt-0.5">
                  65th Batch Cadet Admission Advertisement (2027–28 Session)
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-sm font-mono text-[11px] bg-amber-100 text-amber-900 border border-amber-300">
                Printed 2026 Dates Passed
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
              <button
                type="button"
                onClick={() => setAdZoomOpen(true)}
                className="md:col-span-5 group relative overflow-hidden rounded-sm border border-light-outline-variant bg-slate-50 cursor-zoom-in text-left"
              >
                <img
                  src={admissionAdSrc}
                  alt="Official Pakistan Marine Academy 65th Batch Cadet Admission Advertisement poster"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-2 right-2 px-2 py-1 rounded-sm bg-[#0B2D63]/90 text-white font-mono text-[11px] inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    zoom_in
                  </span>
                  Enlarge
                </span>
              </button>
              <div className="md:col-span-7 flex flex-col gap-3">
                <div className="bg-amber-50 border-l-4 border-amber-600 rounded-sm p-4 text-sm text-amber-950 font-body">
                  <strong>Important Notice:</strong> This uploaded poster shows the 65th Batch
                  printed deadline of <strong>23 July 2026</strong> and test date of{' '}
                  <strong>9 August 2026</strong>, which have passed. It is retained strictly as an
                  official layout/reference archive until PMA publishes the next intake circular.
                </div>
                <ul className="space-y-2 font-body text-body-sm text-light-on-surface-variant">
                  <li>
                    <strong className="text-light-primary">Seats printed on poster:</strong> 75
                    Nautical Science / 75 Marine Engineering (confirm active intake in official PDF).
                  </li>
                  <li>
                    <strong className="text-light-primary">City-list verification note:</strong> The
                    printed 65th Batch poster lists <strong>Rawalpindi</strong>, whereas the active
                    editable NTS city list currently lists <strong>Islamabad</strong>. Verify in
                    Admin → Admissions before launch.
                  </li>
                  <li>
                    <strong className="text-light-primary">Admissions contact on poster:</strong>{' '}
                    admissions@pakistanmarineacademy.edu.pk · 021-99241201-5 Ext: 114.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. Eligibility Requirements */}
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
              Eligibility criteria apply to male Pakistani citizens as published in official PMA
              admission notices. Exact thresholds and equivalences are governed by the active intake
              circular.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {[
                {
                  icon: 'flag',
                  title: 'Nationality',
                  desc: 'Male Pakistani citizen meeting national documentation requirements.',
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
              National Testing Service (NTS). {admissionCycle.slipTimingNote}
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

          {/* 6. Entrance Test Centres */}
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
              Configured NTS examination centre <strong>cities</strong> (not specific building
              venues) for {admissionCycle.cycleName}. Exact venue addresses appear on your issued
              NTS roll-number slip. Note: Verify Rawalpindi vs Islamabad against the current
              official notice.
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

          {/* 8. Step 6: Physical Efficiency Test (PET) & Interview */}
          <section
            id="pet"
            className="scroll-mt-28 bg-light-surface-container-low border-l-4 border-l-maritime-accent border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
                Step 6 of 8 · Stage 4 · Editable Per Cycle
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-0.5">
                Physical Efficiency Test (PET) &amp; Interview
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {admissionCycle.petInterviewNote} Standards below apply to {admissionCycle.cycleName}{' '}
              and are editable from the administration interface.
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

          {/* 9. Merit List */}
          <section
            id="merit-list"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-headline-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              Final Merit / Selected List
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

          {/* 10. Joining Instructions */}
          <section
            id="joining"
            className="scroll-mt-28 bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-headline-lg text-light-primary-container border-b border-light-outline-variant pb-2">
              Joining &amp; Reporting Instructions
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Selected candidates receive official call letters and joining instructions specifying
              prescribed fee payment, joining acknowledgement submission, reporting dates, original
              certificates, and kit requirements for induction at PMA Karachi.
            </p>
          </section>

          {/* 11. Downloadable Admission Prospectus */}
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

      {/* Poster Lightbox */}
      <AnimatePresence>
        {adZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAdZoomOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 p-4 flex items-center justify-center cursor-zoom-out"
            role="dialog"
            aria-modal="true"
            aria-label="65th Batch Cadet Admission Advertisement full view"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl max-h-[92vh] bg-white rounded-sm overflow-auto p-2 cursor-default"
            >
              <button
                type="button"
                onClick={() => setAdZoomOpen(false)}
                aria-label="Close enlarged poster"
                className="sticky top-2 float-right ml-2 w-9 h-9 rounded-full bg-[#0B2D63] text-white flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
              <img
                src={admissionAdSrc}
                alt="65th Batch Cadet Admission Advertisement full view"
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

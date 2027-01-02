import { useEffect, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useSiteData } from '../context/SiteDataContext';
import {
  ADMISSION_STAGES,
  ADMISSION_STEPS,
  GP_III_ADMISSIONS_NOTICE,
  RoutePath,
} from '../data/pmaData';

interface AdmissionsStepsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const STORAGE_KEY = 'pma_admission_steps_v2';

export function AdmissionsStepsPage({ onNavigate }: AdmissionsStepsPageProps) {
  const { admissionCycle } = useSiteData();
  const [completed, setCompleted] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // ignore storage errors
    }
  }, [completed]);

  const toggleStep = (num: number) => {
    setCompleted((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num].sort((a, b) => a - b)
    );
  };

  const progressPct = Math.round((completed.length / ADMISSION_STEPS.length) * 100);

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Admissions', to: '/admissions' },
          { label: '8 Steps to Admission' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
              {admissionCycle.cycleName}
            </span>
            <h1 className="font-headline text-display-md text-light-primary-container mt-0.5">
              8 Steps to Admission
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-1 max-w-3xl">
              Applies specifically to <strong>Cadet Nautical Science</strong> &amp;{' '}
              <strong>Cadet Marine Engineering</strong>. Click any step below to track readiness in
              this browser (local checklist — no personal data submitted).
            </p>
          </div>
          <div className="flex items-center gap-gutter-md shrink-0">
            <span className="font-mono text-mono-md text-light-primary-container tabular-nums bg-light-surface-container px-4 py-2 rounded-sm border border-light-outline-variant">
              {completed.length} / {ADMISSION_STEPS.length} Completed
            </span>
            {completed.length > 0 && (
              <button
                type="button"
                onClick={() => setCompleted([])}
                className="font-label text-label-md text-light-secondary hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* 5-Stage Canonical Overview Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ADMISSION_STAGES.map((stage) => (
            <div
              key={stage.stage}
              className="bg-light-primary-container text-white rounded-md p-4 flex flex-col gap-1 border border-academy-gold/40"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-academy-gold">
                Stage {stage.stage}
              </span>
              <span className="font-headline text-title-md text-white leading-snug">
                {stage.title}
              </span>
              <span className="font-body text-xs text-white/80">{stage.summary}</span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-light-surface-container rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-academy-gold h-full transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        {/* Canonical 8-Step Checklist Grid (incl. Step 6 PET & Interview & Step 8 Fee/Acknowledgement) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {ADMISSION_STEPS.map((step) => {
            const done = completed.includes(step.number);
            return (
              <button
                key={step.number}
                type="button"
                aria-pressed={done}
                onClick={() => toggleStep(step.number)}
                className={`text-left h-full rounded-md p-gutter-lg border transition-colors flex flex-col justify-between gap-gutter-md cursor-pointer ${
                  done
                    ? 'bg-light-secondary-container border-light-secondary text-light-on-secondary-container'
                    : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-secondary'
                }`}
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-label-md text-light-secondary tabular-nums">
                      Step {step.number}
                    </span>
                    <span
                      className={`material-symbols-outlined text-title-lg ${
                        done ? 'text-light-secondary' : 'text-light-outline-variant'
                      }`}
                      aria-hidden="true"
                    >
                      {done ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </div>
                  <h2 className="font-headline text-title-lg text-light-primary-container">
                    {step.title}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {step.checklistDesc}
                  </p>
                </div>
                <span className="font-label text-label-sm text-light-primary-container">
                  {done ? 'Completed' : 'Mark complete'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Step 6 Fitness Standards Quick Reference */}
        <div
          id="selection"
          className="scroll-mt-28 bg-light-surface-container-low border border-light-outline-variant border-l-4 border-l-maritime-accent rounded-md p-gutter-xl flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-label text-label-md text-maritime-accent uppercase tracking-wider">
                Step 6 Reference · Configurable Per Cycle
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-1">
                PET Standards &amp; Interview Timing
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/apply')}
              className="px-gutter-lg py-2.5 rounded-sm bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-lg transition-colors cursor-pointer"
            >
              Enquiries &amp; Portal Status
            </button>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {admissionCycle.petInterviewNote}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            {admissionCycle.petStandards.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-light-outline-variant rounded-sm p-3.5 flex flex-col gap-1"
              >
                <span className="font-headline text-title-md text-light-primary-container">
                  {item.exercise}
                </span>
                <span className="font-label text-label-sm text-maritime-accent">
                  {item.requirement}
                </span>
                <span className="font-mono text-xs text-slate-600">{item.timeLimit}</span>
              </div>
            ))}
          </div>
          <p className="font-body text-xs text-slate-600">
            <strong>Slip timing note:</strong> {admissionCycle.slipTimingNote}
          </p>
        </div>

        {/* Comparison Table: Cadet vs GP-III & NTS Centres */}
        <div className="flex flex-col gap-gutter-md pt-gutter-sm">
          <h2 className="font-headline text-headline-lg text-light-primary-container">
            Admission Scope &amp; NTS Test Centres
          </h2>
          <div className="overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-primary-container text-light-on-primary">
                  <th className="px-gutter-lg py-3 font-label text-label-lg">Program Track</th>
                  <th className="px-gutter-lg py-3 font-label text-label-lg">
                    Entrance Procedure
                  </th>
                  <th className="px-gutter-lg py-3 font-label text-label-lg">
                    Status / Verification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                <tr className="hover:bg-light-surface-container-low">
                  <td className="px-gutter-lg py-4 font-headline text-title-md text-light-primary-container">
                    Cadet Nautical Science &amp; Cadet Marine Engineering
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface">
                    1. Application → 2. NTS Entrance Examination → 3. Medical Fitness Examination →
                    4. PET &amp; Interview → 5. Final Merit &amp; Joining
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-sm text-light-on-surface-variant">
                    Confirm active intake dates and requirements on official PMA circulars.
                  </td>
                </tr>
                <tr className="hover:bg-light-surface-container-low">
                  <td className="px-gutter-lg py-4 font-headline text-title-md text-light-primary-container">
                    General Purpose-III (GP-III)
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface">
                    Separate rating-level procedure managed via Seamen Training Wing (STW). Does
                    not automatically follow the Cadet NTS process.
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-sm text-light-primary-container font-semibold">
                    {GP_III_ADMISSIONS_NOTICE.status}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-3">
            <h3 className="font-headline text-title-lg text-light-primary-container">
              NTS Entrance Examination Centres ({admissionCycle.ntsCentres.length} Cities)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {admissionCycle.ntsCentres.map((city) => (
                <span
                  key={city}
                  className="px-3 py-2 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-primary-container text-center"
                >
                  {city}
                </span>
              ))}
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Confirm your exact test venue address on the NTS roll-number slip issued before the
              examination. (Note: The 65th Batch ad poster lists Rawalpindi rather than Islamabad —
              verify in Admin → Admissions.)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

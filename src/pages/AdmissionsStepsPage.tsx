import { useEffect, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useSiteData } from '../context/SiteDataContext';
import {
  ADMISSION_STEPS,
  GP_III_ADMISSIONS_NOTICE,
  PET_INTERVIEW_STAGE,
  RoutePath,
} from '../data/pmaData';

interface AdmissionsStepsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const STORAGE_KEY = 'pma_admission_steps_v1';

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
          { label: '8 Steps to Admission & PET/Interview Stage' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <div>
            <h1 className="font-headline text-display-md text-light-primary-container">
              8 Steps to Admission
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-1">
              Applies specifically to <strong>Cadet Nautical Science</strong> &amp;{' '}
              <strong>Cadet Marine Engineering</strong>. Click any step below to track readiness in
              this browser (demo checklist — saved locally only).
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

        {/* Progress Bar */}
        <div className="w-full bg-light-surface-container rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-academy-gold h-full transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        {/* 8-Step Checklist Grid — PET deliberately excluded */}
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

        {/* SEPARATE Selection-Stage Section: PET & Interview */}
        <div
          id="selection"
          className="scroll-mt-28 bg-light-surface-container-low border border-light-outline-variant border-l-4 border-l-maritime-accent rounded-md p-gutter-xl flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-label text-label-md text-maritime-accent uppercase tracking-wider">
                {PET_INTERVIEW_STAGE.appliesTo}
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary-container mt-1">
                {PET_INTERVIEW_STAGE.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/admissions/apply')}
              className="px-gutter-lg py-2.5 rounded-sm bg-academy-gold text-light-primary hover:bg-academy-gold-soft font-label text-label-lg transition-colors cursor-pointer"
            >
              Forms &amp; Inquiry
            </button>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {PET_INTERVIEW_STAGE.summary}
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {PET_INTERVIEW_STAGE.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 bg-white border border-light-outline-variant rounded-sm p-3 font-body text-body-sm text-light-on-surface"
              >
                <span
                  className="material-symbols-outlined text-maritime-accent shrink-0 mt-0.5 text-[18px]"
                  aria-hidden="true"
                >
                  fact_check
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="font-label text-label-md text-light-primary-container">
            {PET_INTERVIEW_STAGE.priorityNotice}
          </p>
        </div>

        {/* Comparison Table: Admission Process Scope (Cadet Programs vs GP-III) & NTS Centres */}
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
                  <th className="px-gutter-lg py-3 font-label text-label-lg">Status / Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                <tr className="hover:bg-light-surface-container-low">
                  <td className="px-gutter-lg py-4 font-headline text-title-md text-light-primary-container">
                    Cadet Nautical Science &amp; Cadet Marine Engineering
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface">
                    Application → NTS Entrance Exam → Medical Examination → Separate PET &amp;
                    Interview Stage → Final Merit List → Joining
                  </td>
                  <td className="px-gutter-lg py-4 font-body text-body-sm text-light-on-surface-variant">
                    Owner-supplied general sequence; confirm active circular with PMA.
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
              examination.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

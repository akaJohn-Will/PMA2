import { FormEvent, useMemo, useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import {
  ALEVEL_GRADES,
  ALevelGrade,
  CheckerInput,
  ColorVisionOption,
  CriterionResult,
  DOMICILES,
  DomicileOption,
  EligibilityEvaluation,
  evaluateEligibility,
  MaritalStatusOption,
  NationalityOption,
  ProgramOption,
  QUALIFICATIONS,
  QualificationOption,
} from '../lib/eligibility';

const INITIAL_INPUT: CheckerInput = {
  program: 'cadet',
  nationality: 'Pakistani Citizen',
  maritalStatus: 'Unmarried',
  domicile: 'Sindh',
  ageYears: '',
  qualification: 'F.Sc Pre-Engineering',
  marksPercentage: 70,
  aLevelMaths: '',
  aLevelPhysics: '',
  aLevelChemistry: '',
  colorVision: 'Normal Color Vision',
};

const PERCENTAGE_QUALIFICATIONS: QualificationOption[] = [
  'F.Sc Pre-Engineering',
  'F.Sc Part-I + Hope Certificate',
  'DAE Diploma',
  'Matriculation / SSC',
];

function statusIcon(status: CriterionResult['status']) {
  if (status === 'pass') return { name: 'check_circle', color: 'text-emerald-700' };
  if (status === 'fail') return { name: 'cancel', color: 'text-cta-crimson' };
  return { name: 'pending', color: 'text-amber-700' };
}

function outcomeStyles(outcome: EligibilityEvaluation['outcome']) {
  if (outcome === 'preliminary_eligible') {
    return 'bg-emerald-50 border-emerald-600 text-emerald-950';
  }
  if (outcome === 'criteria_not_met') {
    return 'bg-rose-50 border-cta-crimson text-rose-950';
  }
  return 'bg-amber-50 border-amber-600 text-amber-950';
}

export function EligibilityChecker() {
  const { admissionCycle } = useSiteData();
  const [input, setInput] = useState<CheckerInput>(INITIAL_INPUT);
  const [result, setResult] = useState<EligibilityEvaluation | null>(null);

  const isALevel = input.qualification === 'A-Level (Maths / Physics / Chemistry)';
  const isPercentage = PERCENTAGE_QUALIFICATIONS.includes(input.qualification);

  const isFormValid = useMemo(() => {
    const validAge =
      typeof input.ageYears === 'number' &&
      !Number.isNaN(input.ageYears) &&
      input.ageYears >= 14 &&
      input.ageYears <= 40;
    if (!validAge) return false;
    if (isALevel) {
      return Boolean(input.aLevelMaths && input.aLevelPhysics && input.aLevelChemistry);
    }
    if (isPercentage) {
      return (
        typeof input.marksPercentage === 'number' &&
        !Number.isNaN(input.marksPercentage) &&
        input.marksPercentage >= 0 &&
        input.marksPercentage <= 100
      );
    }
    return true;
  }, [
    input.ageYears,
    input.marksPercentage,
    input.aLevelMaths,
    input.aLevelPhysics,
    input.aLevelChemistry,
    isALevel,
    isPercentage,
  ]);

  const applicableDomicileNote = useMemo(() => {
    if (input.program !== 'cadet') {
      return 'GP-III age rules are configured separately by the Seamen Training Wing.';
    }
    const rules = admissionCycle.eligibilityRules;
    const designated = rules.designatedDomiciles.includes(input.domicile);
    const maxAge = designated ? rules.cadetDesignatedMaxAge : rules.cadetStandardMaxAge;
    const statusLabel = rules.cadetAgeRuleConfirmed
      ? 'confirmed cycle rule'
      : 'provisional — confirm with official circular';
    return `Derived age limit for ${input.domicile}: up to ${maxAge} years (${statusLabel}).`;
  }, [input.program, input.domicile, admissionCycle.eligibilityRules]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    const evaluation = evaluateEligibility(
      input,
      admissionCycle.eligibilityRules,
      admissionCycle.ageCutoffDate
    );
    setResult(evaluation);
  };

  const handleReset = () => {
    setInput(INITIAL_INPUT);
    setResult(null);
  };

  return (
    <div className="bg-white border border-light-outline-variant rounded-md shadow-sm overflow-hidden">
      <div className="bg-[#0B2D63] text-white px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-headline text-title-lg text-white">
            Interactive Preliminary Eligibility Checker
          </h3>
          <p className="font-body text-xs text-white/80">
            Active Reference: {admissionCycle.cycleName} · Age cutoff date:{' '}
            <span className="font-mono">{admissionCycle.ageCutoffDate}</span> · Evaluated locally
            (no personal information stored).
          </p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-sm bg-white/10 border border-white/20 text-academy-gold-soft">
          Preliminary Only
        </span>
      </div>

      <form onSubmit={handleSubmit} className="p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {/* 1. Program */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ec-program" className="font-label text-label-md text-light-primary">
            Program
          </label>
          <select
            id="ec-program"
            value={input.program}
            onChange={(e) => setInput({ ...input, program: e.target.value as ProgramOption })}
            className="rounded-sm border border-slate-300 bg-white px-3 py-2.5 font-body text-body-md text-slate-900 focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
          >
            <option value="cadet">{admissionCycle.cadetBatchLabel}</option>
            <option value="gp3">{admissionCycle.gp3BatchLabel}</option>
          </select>
        </div>

        {/* 2. Nationality */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ec-nationality" className="font-label text-label-md text-light-primary">
            Nationality
          </label>
          <select
            id="ec-nationality"
            value={input.nationality}
            onChange={(e) =>
              setInput({ ...input, nationality: e.target.value as NationalityOption })
            }
            className="rounded-sm border border-slate-300 bg-white px-3 py-2.5 font-body text-body-md text-slate-900 focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
          >
            <option value="Pakistani Citizen">Pakistani Citizen</option>
            <option value="Other Nationality">Other Nationality</option>
          </select>
        </div>

        {/* 3. Marital Status */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ec-marital" className="font-label text-label-md text-light-primary">
            Marital Status
          </label>
          <select
            id="ec-marital"
            value={input.maritalStatus}
            onChange={(e) =>
              setInput({ ...input, maritalStatus: e.target.value as MaritalStatusOption })
            }
            className="rounded-sm border border-slate-300 bg-white px-3 py-2.5 font-body text-body-md text-slate-900 focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
          >
            <option value="Unmarried">Unmarried</option>
            <option value="Married">Married</option>
          </select>
        </div>

        {/* 4. Domicile (auto-derives applicable age limit — NO checkbox) */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ec-domicile" className="font-label text-label-md text-light-primary">
            Domicile
          </label>
          <select
            id="ec-domicile"
            value={input.domicile}
            onChange={(e) => setInput({ ...input, domicile: e.target.value as DomicileOption })}
            className="rounded-sm border border-slate-300 bg-white px-3 py-2.5 font-body text-body-md text-slate-900 focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
          >
            {DOMICILES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <span className="font-body text-[11px] text-slate-600">{applicableDomicileNote}</span>
        </div>

        {/* 5. Age as at cutoff date */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ec-age" className="font-label text-label-md text-light-primary">
            Age as at {admissionCycle.ageCutoffDate} (years)
          </label>
          <input
            id="ec-age"
            type="number"
            min={14}
            max={40}
            step="0.1"
            placeholder="e.g. 19"
            value={input.ageYears}
            onChange={(e) =>
              setInput({
                ...input,
                ageYears: e.target.value === '' ? '' : Number(e.target.value),
              })
            }
            className="rounded-sm border border-slate-300 bg-white px-3 py-2.5 font-body text-body-md text-slate-900 focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
          />
        </div>

        {/* 6. Color Vision */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ec-vision" className="font-label text-label-md text-light-primary">
            Color Vision
          </label>
          <select
            id="ec-vision"
            value={input.colorVision}
            onChange={(e) =>
              setInput({ ...input, colorVision: e.target.value as ColorVisionOption })
            }
            className="rounded-sm border border-slate-300 bg-white px-3 py-2.5 font-body text-body-md text-slate-900 focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
          >
            <option value="Normal Color Vision">Normal Color Vision</option>
            <option value="Color Blind">Color Blind</option>
          </select>
        </div>

        {/* 7. Qualification */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label htmlFor="ec-qual" className="font-label text-label-md text-light-primary">
            Qualification
          </label>
          <select
            id="ec-qual"
            value={input.qualification}
            onChange={(e) =>
              setInput({
                ...input,
                qualification: e.target.value as QualificationOption,
              })
            }
            className="rounded-sm border border-slate-300 bg-white px-3 py-2.5 font-body text-body-md text-slate-900 focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
          >
            {QUALIFICATIONS.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
        </div>

        {/* 8. Adaptive Academic Input: A-Level 3 Grade Selectors OR Percentage Slider + Numeric */}
        {isALevel && (
          <div className="md:col-span-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <div className="flex flex-col gap-1">
              <label htmlFor="ec-math" className="font-label text-label-sm text-light-primary">
                A-Level Mathematics Grade
              </label>
              <select
                id="ec-math"
                value={input.aLevelMaths}
                onChange={(e) =>
                  setInput({ ...input, aLevelMaths: e.target.value as ALevelGrade | '' })
                }
                className="rounded-sm border border-slate-300 bg-white px-3 py-2 font-body text-body-sm"
              >
                <option value="">Select grade</option>
                {ALEVEL_GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="ec-physics" className="font-label text-label-sm text-light-primary">
                A-Level Physics Grade
              </label>
              <select
                id="ec-physics"
                value={input.aLevelPhysics}
                onChange={(e) =>
                  setInput({ ...input, aLevelPhysics: e.target.value as ALevelGrade | '' })
                }
                className="rounded-sm border border-slate-300 bg-white px-3 py-2 font-body text-body-sm"
              >
                <option value="">Select grade</option>
                {ALEVEL_GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="ec-chem" className="font-label text-label-sm text-light-primary">
                A-Level Chemistry Grade
              </label>
              <select
                id="ec-chem"
                value={input.aLevelChemistry}
                onChange={(e) =>
                  setInput({ ...input, aLevelChemistry: e.target.value as ALevelGrade | '' })
                }
                className="rounded-sm border border-slate-300 bg-white px-3 py-2 font-body text-body-sm"
              >
                <option value="">Select grade</option>
                {ALEVEL_GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {isPercentage && (
          <div className="md:col-span-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="ec-marks" className="font-label text-label-md text-light-primary">
                Overall Marks Percentage ({input.qualification})
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="ec-marks-num"
                  type="number"
                  min={0}
                  max={100}
                  step="0.5"
                  aria-label="Percentage marks numeric input"
                  value={input.marksPercentage}
                  onChange={(e) => {
                    const raw = e.target.value;
                    if (raw === '') {
                      setInput({ ...input, marksPercentage: '' });
                    } else {
                      const clamped = Math.min(100, Math.max(0, Number(raw)));
                      setInput({ ...input, marksPercentage: clamped });
                    }
                  }}
                  className="w-20 rounded-sm border border-slate-300 bg-white px-2 py-1 font-mono text-sm text-right"
                />
                <span className="font-mono text-sm text-slate-700">%</span>
              </div>
            </div>
            <input
              id="ec-marks"
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={input.marksPercentage === '' ? 0 : input.marksPercentage}
              onChange={(e) => setInput({ ...input, marksPercentage: Number(e.target.value) })}
              className="w-full accent-[#0B2D63] cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[11px] text-slate-500">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        )}

        <div className="md:col-span-2 flex flex-col gap-2 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!isFormValid}
              className="px-gutter-lg py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover disabled:bg-slate-300 disabled:text-slate-600 disabled:cursor-not-allowed text-white font-label text-label-lg uppercase tracking-wide transition-colors cursor-pointer"
            >
              Check Preliminary Eligibility
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-gutter-lg py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-50 font-label text-label-lg transition-colors cursor-pointer"
            >
              Reset Form
            </button>
          </div>
          {!isFormValid && (
            <p className="font-body text-xs text-slate-600">
              Enter a valid age (14–40) and complete the required academic marks/grades to run the preliminary check.
            </p>
          )}
          <p className="font-body text-xs text-slate-600 border-t border-slate-200 pt-2">
            Eligibility criteria apply to male Pakistani citizens as published in official PMA admission notices.
          </p>
        </div>
      </form>

      {/* Evaluation Outcome Panel */}
      {result && (
        <div
          role="status"
          aria-live="polite"
          className="border-t border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md bg-light-surface"
        >
          <div className={`border-l-4 rounded-sm p-gutter-md ${outcomeStyles(result.outcome)}`}>
            <p className="font-mono text-[11px] uppercase tracking-wider opacity-80">
              {admissionCycle.cycleName} · Applicable Age Rule: {result.applicableAgeLimitLabel}
            </p>
            <h4 className="font-headline text-headline-md mt-0.5">{result.outcomeLabel}</h4>
            <p className="font-body text-body-sm mt-1">{result.summary}</p>
          </div>

          <ul className="divide-y divide-light-outline-variant border border-light-outline-variant rounded-sm bg-white">
            {result.criteria.map((item) => {
              const icon = statusIcon(item.status);
              return (
                <li key={item.criterion} className="p-3.5 flex items-start gap-3">
                  <span
                    className={`material-symbols-outlined shrink-0 mt-0.5 text-[20px] ${icon.color}`}
                    aria-hidden="true"
                  >
                    {icon.name}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-label text-label-md text-light-primary">
                        {item.criterion}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-slate-100 text-slate-600">
                        {item.status === 'pass'
                          ? 'Met'
                          : item.status === 'fail'
                          ? 'Not Met'
                          : 'Manual Review'}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-slate-600 mt-0.5">
                      {item.explanation}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="font-body text-xs text-slate-600">
            <strong>Notice:</strong> Eligibility criteria apply to male Pakistani citizens as published in official PMA admission notices.{' '}
            {admissionCycle.eligibilityRules.ruleSourceNote} This tool provides preliminary guidance only and does{' '}
            <strong>not</strong> guarantee admission. No applicant details are saved or transmitted.
          </p>
        </div>
      )}
    </div>
  );
}

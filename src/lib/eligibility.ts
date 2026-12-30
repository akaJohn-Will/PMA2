/**
 * Central, configurable Eligibility Checker Engine.
 * All limits and thresholds come from AdmissionCycle.eligibilityRules stored in Firestore.
 * No academic thresholds, equivalences, or medical rules are fabricated or scattered in the form.
 */

export type ProgramOption = 'cadet' | 'gp3';
export type NationalityOption = 'Pakistani Citizen' | 'Other Nationality';
export type MaritalStatusOption = 'Unmarried' | 'Married';
export type DomicileOption =
  | 'Sindh'
  | 'Punjab'
  | 'Khyber Pakhtunkhwa'
  | 'FATA'
  | 'Gilgit-Baltistan'
  | 'AJK'
  | 'Balochistan';

export type QualificationOption =
  | 'F.Sc Pre-Engineering'
  | 'A-Level (Maths / Physics / Chemistry)'
  | 'F.Sc Part-I + Hope Certificate'
  | 'DAE Diploma'
  | 'Matriculation / SSC';

export type ColorVisionOption = 'Normal Color Vision' | 'Color Blind';
export type ALevelGrade = 'A*' | 'A' | 'B' | 'C' | 'D' | 'E' | 'U';

export const DOMICILES: DomicileOption[] = [
  'Sindh',
  'Punjab',
  'Khyber Pakhtunkhwa',
  'FATA',
  'Gilgit-Baltistan',
  'AJK',
  'Balochistan',
];

export const QUALIFICATIONS: QualificationOption[] = [
  'F.Sc Pre-Engineering',
  'A-Level (Maths / Physics / Chemistry)',
  'F.Sc Part-I + Hope Certificate',
  'DAE Diploma',
  'Matriculation / SSC',
];

export const ALEVEL_GRADES: ALevelGrade[] = ['A*', 'A', 'B', 'C', 'D', 'E', 'U'];

export interface EligibilityRuleConfig {
  /** Standard max age (years) for Cadet Program when official rule is confirmed */
  cadetStandardMaxAge: number;
  /** Designated-area max age (years) for Cadet Program when official rule is confirmed */
  cadetDesignatedMaxAge: number;
  /** Domiciles mapped to the designated-area age limit — admin editable */
  designatedDomiciles: DomicileOption[];
  /** Whether the official Cadet age limit & domicile mapping has been confirmed by PMA */
  cadetAgeRuleConfirmed: boolean;
  /** Optional minimum percentage for Cadet percentage-based qualifications (null = unconfirmed / manual review) */
  cadetMinPercentage: number | null;
  /** Optional minimum A-Level grade accepted (null = unconfirmed / manual review) */
  cadetMinALevelGrade: ALevelGrade | null;
  /** Whether DAE Diploma is officially accepted for Cadet Program ('yes' | 'no' | 'manual_review') */
  cadetDaeAccepted: 'yes' | 'no' | 'manual_review';
  /** Whether F.Sc Part-I + Hope Certificate is accepted for Cadet Program */
  cadetHopeCertAccepted: 'yes' | 'no' | 'manual_review';
  /** GP-III max age (null = awaiting official confirmation) */
  gp3MaxAge: number | null;
  /** GP-III min age (null = awaiting official confirmation) */
  gp3MinAge: number | null;
  /** GP-III min percentage (null = awaiting official confirmation) */
  gp3MinPercentage: number | null;
  /** Optional note summarizing rule provenance */
  ruleSourceNote: string;
}

export const DEFAULT_ELIGIBILITY_RULES: EligibilityRuleConfig = {
  cadetStandardMaxAge: 20,
  cadetDesignatedMaxAge: 21,
  designatedDomiciles: ['FATA', 'Gilgit-Baltistan', 'AJK', 'Balochistan'],
  cadetAgeRuleConfirmed: false,
  cadetMinPercentage: null,
  cadetMinALevelGrade: null,
  cadetDaeAccepted: 'manual_review',
  cadetHopeCertAccepted: 'manual_review',
  gp3MaxAge: null,
  gp3MinAge: null,
  gp3MinPercentage: null,
  ruleSourceNote:
    'Pending official confirmation of exact academic percentage thresholds, A-Level grade equivalences, and domicile-based age-limit mapping from the active PMA admission circular.',
};

export interface CheckerInput {
  program: ProgramOption;
  nationality: NationalityOption;
  maritalStatus: MaritalStatusOption;
  domicile: DomicileOption;
  ageYears: number | '';
  qualification: QualificationOption;
  marksPercentage: number | '';
  aLevelMaths: ALevelGrade | '';
  aLevelPhysics: ALevelGrade | '';
  aLevelChemistry: ALevelGrade | '';
  colorVision: ColorVisionOption;
}

export type CriterionStatus = 'pass' | 'fail' | 'review';

export interface CriterionResult {
  criterion: string;
  status: CriterionStatus;
  explanation: string;
}

export type OverallOutcome = 'preliminary_eligible' | 'criteria_not_met' | 'manual_review';

export interface EligibilityEvaluation {
  outcome: OverallOutcome;
  outcomeLabel: string;
  summary: string;
  applicableAgeLimitLabel: string;
  criteria: CriterionResult[];
}

const GRADE_RANK: Record<ALevelGrade, number> = {
  'A*': 7,
  A: 6,
  B: 5,
  C: 4,
  D: 3,
  E: 2,
  U: 1,
};

export function evaluateEligibility(
  input: CheckerInput,
  rules: EligibilityRuleConfig,
  ageCutoffDate: string
): EligibilityEvaluation {
  const criteria: CriterionResult[] = [];
  const isDesignated = rules.designatedDomiciles.includes(input.domicile);
  const cadetMaxAge = isDesignated ? rules.cadetDesignatedMaxAge : rules.cadetStandardMaxAge;

  // 1. Nationality
  if (input.nationality === 'Pakistani Citizen') {
    criteria.push({
      criterion: 'Nationality',
      status: 'pass',
      explanation: 'Pakistani citizenship meets the standard national eligibility requirement.',
    });
  } else {
    criteria.push({
      criterion: 'Nationality',
      status: 'fail',
      explanation: 'Non-Pakistani nationality does not meet the standard admission nationality requirement.',
    });
  }

  // 2. Marital Status
  if (input.program === 'cadet') {
    if (input.maritalStatus === 'Unmarried') {
      criteria.push({
        criterion: 'Marital Status',
        status: 'pass',
        explanation: 'Unmarried status matches the standard Cadet Program requirement.',
      });
    } else {
      criteria.push({
        criterion: 'Marital Status',
        status: 'fail',
        explanation: 'Cadet Nautical Science & Marine Engineering require applicants to be unmarried.',
      });
    }
  } else {
    criteria.push({
      criterion: 'Marital Status',
      status: 'review',
      explanation:
        'GP-III marital-status policy must be confirmed directly against the current official Seamen Training Wing circular.',
    });
  }

  // 3. Age as at cutoff date (automatically determined from domicile — NO checkbox)
  let applicableAgeLimitLabel = 'Pending official rule confirmation';
  if (input.program === 'cadet') {
    applicableAgeLimitLabel = rules.cadetAgeRuleConfirmed
      ? `${cadetMaxAge} years (${isDesignated ? 'designated-area domicile' : 'standard domicile'} limit confirmed)`
      : `Up to ${cadetMaxAge} years (provisional ${isDesignated ? 'designated-area' : 'standard'} mapping — official confirmation pending)`;

    if (input.ageYears === '' || Number.isNaN(Number(input.ageYears))) {
      criteria.push({
        criterion: `Age as at ${ageCutoffDate}`,
        status: 'review',
        explanation: 'Enter your age as at the admission cutoff date to evaluate against the domicile-based age rule.',
      });
    } else {
      const age = Number(input.ageYears);
      if (rules.cadetAgeRuleConfirmed) {
        if (age <= cadetMaxAge && age > 0) {
          criteria.push({
            criterion: `Age as at ${ageCutoffDate}`,
            status: 'pass',
            explanation: `Age ${age} is within the confirmed ${cadetMaxAge}-year limit for ${input.domicile} domicile.`,
          });
        } else {
          criteria.push({
            criterion: `Age as at ${ageCutoffDate}`,
            status: 'fail',
            explanation: `Age ${age} exceeds the confirmed ${cadetMaxAge}-year limit for ${input.domicile} domicile.`,
          });
        }
      } else {
        criteria.push({
          criterion: `Age as at ${ageCutoffDate}`,
          status: 'review',
          explanation: `Selected domicile (${input.domicile}) maps provisionally to a ${cadetMaxAge}-year limit (standard ${rules.cadetStandardMaxAge} / designated-area ${rules.cadetDesignatedMaxAge}). Confirm the exact official age-relaxation rule and domicile mapping in the active circular before treating ${age} years as final.`,
        });
      }
    }
  } else {
    if (rules.gp3MaxAge !== null && rules.gp3MinAge !== null && input.ageYears !== '') {
      const age = Number(input.ageYears);
      applicableAgeLimitLabel = `${rules.gp3MinAge}–${rules.gp3MaxAge} years (configured GP-III cycle rule)`;
      if (age >= rules.gp3MinAge && age <= rules.gp3MaxAge) {
        criteria.push({
          criterion: `Age as at ${ageCutoffDate}`,
          status: 'pass',
          explanation: `Age ${age} is within the configured GP-III range (${rules.gp3MinAge}–${rules.gp3MaxAge}).`,
        });
      } else {
        criteria.push({
          criterion: `Age as at ${ageCutoffDate}`,
          status: 'fail',
          explanation: `Age ${age} falls outside the configured GP-III range (${rules.gp3MinAge}–${rules.gp3MaxAge}).`,
        });
      }
    } else {
      criteria.push({
        criterion: `Age as at ${ageCutoffDate}`,
        status: 'review',
        explanation:
          'GP-III age limits are separate from Cadet Programs and have not been confirmed in the active admission-cycle configuration. Verify with the official STW circular.',
      });
    }
  }

  // 4. Qualification & Academic Marks / A-Level Grades
  if (input.program === 'cadet') {
    if (input.qualification === 'Matriculation / SSC') {
      criteria.push({
        criterion: 'Qualification',
        status: 'fail',
        explanation:
          'Matriculation / SSC alone does not satisfy the intermediate-level Cadet Program pathway (check GP-III instead).',
      });
    } else if (input.qualification === 'DAE Diploma') {
      criteria.push({
        criterion: 'Qualification (DAE Diploma)',
        status:
          rules.cadetDaeAccepted === 'no'
            ? 'fail'
            : rules.cadetDaeAccepted === 'yes'
            ? 'pass'
            : 'review',
        explanation:
          rules.cadetDaeAccepted === 'manual_review'
            ? 'Official DAE discipline acceptability and equivalence rules require verification against the active PMA circular.'
            : rules.cadetDaeAccepted === 'yes'
            ? 'DAE Diploma is marked eligible under the active cycle configuration.'
            : 'DAE Diploma is marked ineligible under the active cycle configuration.',
      });
    } else if (input.qualification === 'F.Sc Part-I + Hope Certificate') {
      criteria.push({
        criterion: 'Qualification (Hope Certificate)',
        status:
          rules.cadetHopeCertAccepted === 'no'
            ? 'fail'
            : rules.cadetHopeCertAccepted === 'yes'
            ? 'pass'
            : 'review',
        explanation:
          rules.cadetHopeCertAccepted === 'manual_review'
            ? 'F.Sc Part-I with Hope Certificate acceptance must be confirmed against the current intake circular.'
            : rules.cadetHopeCertAccepted === 'yes'
            ? 'Hope Certificate pathway is marked eligible under the active cycle configuration.'
            : 'Hope Certificate pathway is marked ineligible under the active cycle configuration.',
      });
    } else if (input.qualification === 'A-Level (Maths / Physics / Chemistry)') {
      if (!input.aLevelMaths || !input.aLevelPhysics || !input.aLevelChemistry) {
        criteria.push({
          criterion: 'A-Level Subject Grades',
          status: 'review',
          explanation: 'Select grades for Mathematics, Physics, and Chemistry to evaluate A-Level input.',
        });
      } else if (rules.cadetMinALevelGrade) {
        const reqRank = GRADE_RANK[rules.cadetMinALevelGrade];
        const meetsAll =
          GRADE_RANK[input.aLevelMaths] >= reqRank &&
          GRADE_RANK[input.aLevelPhysics] >= reqRank &&
          GRADE_RANK[input.aLevelChemistry] >= reqRank;
        criteria.push({
          criterion: 'A-Level Subject Grades',
          status: meetsAll ? 'pass' : 'fail',
          explanation: meetsAll
            ? `Grades (${input.aLevelMaths}, ${input.aLevelPhysics}, ${input.aLevelChemistry}) meet the configured minimum (${rules.cadetMinALevelGrade}). Confirm official IBCC equivalence.`
            : `One or more grades (${input.aLevelMaths}, ${input.aLevelPhysics}, ${input.aLevelChemistry}) are below the configured minimum (${rules.cadetMinALevelGrade}).`,
        });
      } else {
        criteria.push({
          criterion: 'A-Level Subject Grades',
          status: 'review',
          explanation: `Entered grades (Maths: ${input.aLevelMaths}, Physics: ${input.aLevelPhysics}, Chemistry: ${input.aLevelChemistry}). No official minimum A-Level grade or IBCC equivalence threshold is configured yet — manual review required.`,
        });
      }
    } else {
      // F.Sc Pre-Engineering percentage check
      if (input.marksPercentage === '') {
        criteria.push({
          criterion: 'Marks Percentage',
          status: 'review',
          explanation: 'Enter your marks percentage to compare against configured rules.',
        });
      } else if (rules.cadetMinPercentage !== null) {
        const pct = Number(input.marksPercentage);
        criteria.push({
          criterion: 'Marks Percentage',
          status: pct >= rules.cadetMinPercentage ? 'pass' : 'fail',
          explanation:
            pct >= rules.cadetMinPercentage
              ? `Entered ${pct}% meets the configured cycle threshold (${rules.cadetMinPercentage}%).`
              : `Entered ${pct}% is below the configured cycle threshold (${rules.cadetMinPercentage}%).`,
        });
      } else {
        criteria.push({
          criterion: 'Marks Percentage',
          status: 'review',
          explanation: `Entered ${input.marksPercentage}%. Official minimum percentage threshold is not configured yet in the active admission cycle — confirm against the published PMA advertisement.`,
        });
      }
    }
  } else {
    // GP-III qualification handling (kept strictly separate from Cadet Program)
    if (input.qualification === 'Matriculation / SSC') {
      if (rules.gp3MinPercentage !== null && input.marksPercentage !== '') {
        const pct = Number(input.marksPercentage);
        criteria.push({
          criterion: 'GP-III Qualification & Marks',
          status: pct >= rules.gp3MinPercentage ? 'pass' : 'fail',
          explanation:
            pct >= rules.gp3MinPercentage
              ? `SSC / Matriculation (${pct}%) meets the configured GP-III threshold (${rules.gp3MinPercentage}%).`
              : `SSC / Matriculation (${pct}%) is below the configured GP-III threshold (${rules.gp3MinPercentage}%).`,
        });
      } else {
        criteria.push({
          criterion: 'GP-III Qualification & Marks',
          status: 'review',
          explanation:
            'Matriculation / SSC is referenced for GP-III, but exact official minimum marks and subject rules are awaiting confirmation by the Seamen Training Wing.',
        });
      }
    } else {
      criteria.push({
        criterion: 'GP-III Qualification',
        status: 'review',
        explanation: `You selected ${input.qualification}. Confirm with the Seamen Training Wing whether higher/alternative qualifications qualify for GP-III.`,
      });
    }
  }

  // 5. Color Vision
  if (input.colorVision === 'Normal Color Vision') {
    criteria.push({
      criterion: 'Color Vision',
      status: 'pass',
      explanation: 'Normal color vision aligns with standard STCW maritime fitness expectations.',
    });
  } else {
    criteria.push({
      criterion: 'Color Vision',
      status: 'fail',
      explanation:
        'Color blindness typically conflicts with maritime deck/watchkeeping medical fitness requirements. Confirm official medical board guidance.',
    });
  }

  // Aggregate overall outcome (no guarantee of admission)
  const hasFail = criteria.some((c) => c.status === 'fail');
  const hasReview = criteria.some((c) => c.status === 'review');

  if (hasFail) {
    return {
      outcome: 'criteria_not_met',
      outcomeLabel: 'Criteria Not Met',
      summary:
        'One or more entered details do not satisfy the configured requirements. Review the individual items below and confirm directly against the official PMA admission advertisement.',
      applicableAgeLimitLabel,
      criteria,
    };
  }

  if (hasReview) {
    return {
      outcome: 'manual_review',
      outcomeLabel: 'Manual Review Required',
      summary:
        'No disqualifying issues were found from the configured checks, but one or more rules (such as unconfirmed academic thresholds or domicile age-rule confirmation) require manual verification against the official PMA circular.',
      applicableAgeLimitLabel,
      criteria,
    };
  }

  return {
    outcome: 'preliminary_eligible',
    outcomeLabel: 'Preliminary Eligible',
    summary:
      'Based on the currently configured rules, your profile appears preliminarily eligible. This checker does not guarantee admission; official verification and selection tests always govern.',
    applicableAgeLimitLabel,
    criteria,
  };
}

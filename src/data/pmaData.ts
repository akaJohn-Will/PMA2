/**
 * ============================================================================
 * PAKISTAN MARINE ACADEMY (PMA), KARACHI — CENTRALIZED DATA & DEFAULTS
 * ============================================================================
 * Live editable records are stored in Cloud Firestore and managed via /admin.
 * Real PMA photographs live under /public/assets/aistudio/ and are mapped
 * strictly according to visually verified content (not misleading source names).
 */

import { DEFAULT_ELIGIBILITY_RULES, EligibilityRuleConfig } from '../lib/eligibility';

export type RoutePath =
  | '/'
  | '/about'
  | '/about/leadership'
  | '/about/newsroom'
  | '/about/alumni-visitors'
  | '/admissions'
  | '/admissions/steps'
  | '/admissions/apply'
  | '/academics'
  | '/academics/programs'
  | '/regimental-life'
  | '/regimental-life/honor-board'
  | '/athletics'
  | '/athletics/mariners-sports'
  | '/sea-year'
  | '/sea-year/vessels'
  | '/waterfront'
  | '/waterfront/fleet'
  | '/facilities'
  | '/media'
  | '/downloads'
  | '/admin';

export type AppDestination = RoutePath | `/media/${string}`;

/* ============================================================================
 * 1. CORE SITE IDENTITY, CONTACT, MAP & OPERATIONAL STATUS
 * ============================================================================ */
export type ApplicationStatus = 'OPEN' | 'UPCOMING' | 'CLOSED';
export type OperationalState = 'open' | 'limited' | 'closed' | 'maintenance';

export interface SiteConfigData {
  operationalStatusLabel: string;
  operationalStatusState: OperationalState;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  fax: string;
  email: string;
  hoursNote: string;
  officialWebsiteUrl: string;
  ntsWebsiteUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  xUrl: string;
  tiktokUrl: string;
  mapUrl: string;
  mapEmbedUrl: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  operationalStatusLabel: 'Operational Status: Open',
  operationalStatusState: 'open',
  addressLine1: 'Hawksbay Road, Mauripur',
  addressLine2: 'Karachi-75780, Pakistan',
  phone: '+92-21-99241201 to +92-21-99241205',
  fax: '+92-21-99241206',
  email: 'info@pakistanmarineacademy.edu.pk',
  hoursNote: 'Confirm current public visiting & office hours with Academy administration.',
  officialWebsiteUrl: 'https://pakistanmarineacademy.edu.pk/',
  ntsWebsiteUrl: 'https://www.nts.org.pk/',
  youtubeUrl: 'https://www.youtube.com/@PMAKhiOfficial',
  facebookUrl: 'https://www.facebook.com/share/18yYvmLx5R/',
  instagramUrl: '',
  xUrl: '',
  tiktokUrl: '',
  mapUrl: 'https://www.google.com/maps/place/Pakistan+Marine+Academy/@24.866884,66.932723,9z/',
  mapEmbedUrl: 'https://maps.google.com/maps?q=24.866884,66.932723&z=13&output=embed',
};

export const SITE_CONFIG = {
  shortName: 'PMA Karachi',
  fullName: 'Pakistan Marine Academy',
  locationShort: 'Karachi',
  ministryLine: 'Ministry of Maritime Affairs · Government of Pakistan',
  officialWebsiteUrl: DEFAULT_SITE_CONFIG.officialWebsiteUrl,
  ntsWebsiteUrl: DEFAULT_SITE_CONFIG.ntsWebsiteUrl,
  admissionsEmail: 'admissions@pakistanmarineacademy.edu.pk',
  admissionsExt: '021-99241201-5 Ext: 114',
  mottoPlaceholder:
    '[PMA confirmation required: Confirm official Academy motto and preferred tagline.]',
  intakeBannerText: 'Cadet Admissions — Nautical Science & Marine Engineering',
  contact: {
    addressLine1: DEFAULT_SITE_CONFIG.addressLine1,
    addressLine2: DEFAULT_SITE_CONFIG.addressLine2,
    phone: DEFAULT_SITE_CONFIG.phone,
    fax: DEFAULT_SITE_CONFIG.fax,
    email: DEFAULT_SITE_CONFIG.email,
    hoursNote: DEFAULT_SITE_CONFIG.hoursNote,
  },
} as const;

/* ============================================================================
 * 2. CENTRAL ADMISSION-CYCLE CONFIGURATION DEFAULTS
 * ============================================================================ */
export interface PetStandardItem {
  id: string;
  exercise: string;
  requirement: string;
  timeLimit: string;
  notes?: string;
}

export interface ProspectusMeta {
  title: string;
  year: string;
  description: string;
  fileSize: string;
  pdfUrl: string;
  storagePath: string;
  available: boolean;
}

export interface AdmissionCycleData {
  id?: string;
  cycleName: string;
  cadetBatchLabel: string;
  gp3BatchLabel: string;
  applicationStatus: ApplicationStatus;
  applicationUrl: string;
  openDate: string;
  closeDate: string;
  testDate: string;
  ageCutoffDate: string;
  slipTimingNote: string;
  petInterviewNote: string;
  admissionAdUrl: string;
  isActive?: boolean;
  ntsCentres: string[];
  petStandards: PetStandardItem[];
  eligibilityRules: EligibilityRuleConfig;
  prospectus: ProspectusMeta;
}

/**
 * Editable NTS examination cities (10 cities).
 * NOTE: The uploaded 65th Batch Admission Ad poster lists "Rawalpindi" rather than "Islamabad".
 * Confirm exact official city list per intake cycle in Admin → Admissions.
 */
export const DEFAULT_NTS_CENTRES: string[] = [
  'Abbottabad',
  'Gwadar',
  'Karachi',
  'Lahore',
  'Multan',
  'Muzaffarabad',
  'Peshawar',
  'Quetta',
  'Islamabad',
  'Sukkur',
];

/** Project-owner-confirmed PET standards (editable per admission cycle) */
export const DEFAULT_PET_STANDARDS: PetStandardItem[] = [
  {
    id: 'run',
    exercise: '1.6 km Run',
    requirement: 'Complete distance',
    timeLimit: 'Within 8 minutes 30 seconds',
  },
  {
    id: 'push-ups',
    exercise: 'Push-Ups',
    requirement: '15 repetitions',
    timeLimit: 'In 2 minutes',
  },
  {
    id: 'sit-ups',
    exercise: 'Sit-Ups',
    requirement: '15 repetitions',
    timeLimit: 'In 2 minutes',
  },
  {
    id: 'chin-ups',
    exercise: 'Chin-Ups',
    requirement: '2 repetitions',
    timeLimit: 'In 2 minutes',
  },
];

export const DEFAULT_PROSPECTUS: ProspectusMeta = {
  title: 'Official Admission Prospectus',
  year: '2026–27',
  description:
    'Official Pakistan Marine Academy prospectus detailing programs, academic standards, selection stages, and joining guidance.',
  fileSize: '',
  pdfUrl: '',
  storagePath: '',
  available: false,
};

export const DEFAULT_ADMISSION_CYCLE: AdmissionCycleData = {
  id: 'current',
  cycleName: '2027–28 Academic Session (65th Batch Reference)',
  cadetBatchLabel: 'Cadet Program (65th Batch)',
  gp3BatchLabel: 'GP-III Seaman (43rd Batch)',
  applicationStatus: 'OPEN',
  applicationUrl: '',
  openDate: '',
  closeDate: '2026-07-23',
  testDate: '2026-08-09',
  ageCutoffDate: '2026-12-31',
  slipTimingNote:
    'Admit / Roll-Number slips are normally issued approximately 1 to 1.5 weeks before the entrance examination (timing is editable; official NTS schedule always governs).',
  petInterviewNote:
    'The Physical Efficiency Test (PET) and personal interview are normally conducted at the same selection centre, on the same day or the following day (editable; official PMA call letter always takes priority).',
  admissionAdUrl: '/assets/aistudio/cadet_portrait_01_9ff4d94d.jpg',
  isActive: true,
  ntsCentres: DEFAULT_NTS_CENTRES,
  petStandards: DEFAULT_PET_STANDARDS,
  eligibilityRules: DEFAULT_ELIGIBILITY_RULES,
  prospectus: DEFAULT_PROSPECTUS,
};

/* ============================================================================
 * 3. VERIFIED PMA REAL MEDIA ASSETS & CENTRAL VIDEO EMBED IDs
 *    (YouTube IDs are stored centrally here — never displayed as raw links)
 * ============================================================================ */
export const HERO_VIDEO_EMBED_ID = 'WnIF23Oi9vE';

export interface TrainingVideoMeta {
  id: string;
  youtubeId: string;
  title: string;
  categoryLabel: string;
  description: string;
  posterUrl?: string;
  facilitySectionId: string;
}

export const TRAINING_VIDEOS: TrainingVideoMeta[] = [
  {
    id: 'sea-survival-training',
    youtubeId: 'auIw1imaUuE',
    title: 'Sea Survival Training',
    categoryLabel: 'STCW · Personal Survival',
    description:
      'Cadets practicing Personal Survival Techniques (PST), lifejacket drills, and inflatable liferaft boarding at Pakistan Marine Academy.',
    posterUrl: '/assets/aistudio/hero_64005cd9.jpg',
    facilitySectionId: 'medical',
  },
  {
    id: 'bridge-simulator-training',
    youtubeId: 'Vr3BvzHIQoM',
    title: 'Bridge Simulator Training',
    categoryLabel: 'Navigation · Full Mission Bridge',
    description:
      'Hands-on shiphandling, radar/ARPA watchkeeping, and bridge resource management exercises inside PMA’s Bridge Simulator.',
    posterUrl: '/assets/aistudio/lab_b092c398.jpg',
    facilitySectionId: 'bridge-sim',
  },
  {
    id: 'fire-fighting-training',
    youtubeId: 'XEHzAeE3VmU',
    title: 'Fire Fighting Training',
    categoryLabel: 'STCW · Fire Response',
    description:
      'Practical fire-extinguisher handling, hose-team drills, and shipboard fire-response training conducted at Pakistan Marine Academy.',
    facilitySectionId: 'infrastructure',
  },
];

export const PMA_MEDIA = {
  crestLogo: '/assets/aistudio/logo_of_PMA_72f3d765.jpg',
  academyFlag: '/assets/aistudio/Pakistan_Marine_Academy_Flag_870348ba.png',
  mainGateHero: '/assets/aistudio/slider_bg_ede5893e.png',
  quaidBlockExterior: '/assets/aistudio/Jinnah_44a41d99.jpg',
  bridgeSimulator: '/assets/aistudio/lab_b092c398.jpg',
  engineRoomSimulator: '/assets/aistudio/05_slide_bridge_simulator_4bfc9f4e.jpg',
  passingOutParade: '/assets/aistudio/album_passing_out_02_c5263659.jpg',
  passingOutRedCarpet: '/assets/aistudio/06_slide_passing_out_c3ec1f04.jpg',
  paradeMarchingSalute: '/assets/aistudio/00_hero_fallback_about_6549491c.jpg',
  paradeFormation: '/assets/aistudio/02_slide_parade_ground_4555a96f.jpg',
  cadetsPlaqueGroup: '/assets/aistudio/03_slide_cadet_drill_0fabd495.jpg',
  classroomLecture: '/assets/aistudio/08_slide_academic_block_35af4440.jpg',
  classroomOfficerBrief: '/assets/aistudio/Qasim_75fc163a.jpg',
  basketballGame: '/assets/aistudio/01_slide_sports_pt_27f2a461.jpg',
  basketballTrophy: '/assets/aistudio/sport_02_cd4489f8.jpg',
  sportsGroup: '/assets/aistudio/sport_03_3074753b.jpg',
  sportsMedalAward: '/assets/aistudio/sport_04_7789726d.jpg',
  drillCompetitionTrophy: '/assets/aistudio/Liaqat_322717d0.jpg',
  waterSurvivalPool: '/assets/aistudio/hero_64005cd9.jpg',
  portOfKarachi: '/assets/aistudio/port_of_karachi_1ec5c213.jpg',
  placementInterviews: '/assets/aistudio/shipboard_sea_service_02_c7c9cf33.jpg',
  quaidBlockGroup: '/assets/aistudio/shipboard_placement_group_7a19d119.jpg',
  quaidBlockSignGroup: '/assets/aistudio/Iqbal_8abbfba6.jpg',
  businessForumAddress: '/assets/aistudio/cadet_moment_38d7283a.jpg',
  admissionAd65: '/assets/aistudio/cadet_portrait_01_9ff4d94d.jpg',
  marpolPoster: '/assets/aistudio/cadet_portrait_02_3d8c2e5c.jpg',
  ladiesFirePoster: '/assets/aistudio/cadet_portrait_03_ffa79a14.jpg',
  ladiesSchedulePoster: '/assets/aistudio/cadet_portrait_04_29f6cd49.jpg',
  riskMgmtPoster: '/assets/aistudio/Tippu_e7ba5491.jpg',
} as const;

export interface MediaSlot {
  id: string;
  src: string;
  alt: string;
  slotLabel: string;
  purpose: string;
  sourceUrl: string;
  licenseStatus: string;
  isIllustrative: boolean;
  replacementStatus:
    | 'Active verified PMA photo — rights confirmation pending'
    | 'Illustrative generic maritime image — awaiting authorized PMA photo'
    | 'Placeholder — awaiting licensed PMA asset'
    | 'Active licensed asset';
}

export const ASSET_INVENTORY: Record<string, MediaSlot> = {
  heroCampus: {
    id: 'heroCampus',
    src: PMA_MEDIA.mainGateHero,
    alt: 'Pakistan Marine Academy main gate and anchor monument at Hawksbay Road, Karachi',
    slotLabel: 'PMA Main Gate & Monument',
    purpose: 'Homepage hero background (Image mode & Video fallback)',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  aboutCampus: {
    id: 'aboutCampus',
    src: PMA_MEDIA.quaidBlockExterior,
    alt: 'Quaid Block exterior building at Pakistan Marine Academy with six academy flags',
    slotLabel: 'Quaid Block Exterior',
    purpose: 'Homepage About section and About PMA main hero image',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  bridgeSimulator: {
    id: 'bridgeSimulator',
    src: PMA_MEDIA.bridgeSimulator,
    alt: 'Transas Full Mission Bridge Simulator inside Pakistan Marine Academy',
    slotLabel: 'Bridge & Navigation Simulator',
    purpose: 'Academics overview hero and Facilities simulator showcase',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  engineWorkshop: {
    id: 'engineWorkshop',
    src: PMA_MEDIA.engineRoomSimulator,
    alt: 'Engine Room and Power Control Simulator consoles at Pakistan Marine Academy',
    slotLabel: 'Engine Room Control Simulator',
    purpose: 'Facilities engineering simulators showcase',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  graduationCadets: {
    id: 'graduationCadets',
    src: PMA_MEDIA.passingOutParade,
    alt: 'Pakistan Marine Academy cadets marching in ceremonial white uniforms with swords and house flags',
    slotLabel: 'Passing-Out Parade Contingent',
    purpose: 'Admissions overview hero image and showcase carousel slide',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  athleticsField: {
    id: 'athleticsField',
    src: PMA_MEDIA.basketballGame,
    alt: 'Pakistan Marine Academy cadets competing in outdoor basketball',
    slotLabel: 'Inter-Divisional Basketball',
    purpose: 'Athletics overview hero and homepage showcase carousel',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  cadetFormation: {
    id: 'cadetFormation',
    src: PMA_MEDIA.paradeFormation,
    alt: 'Pakistan Marine Academy cadets saluting in formation on the parade ground',
    slotLabel: 'Cadet Drill & Parade Ground',
    purpose: 'Homepage Cadet Life preview and Cadet Life hero',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  shipboardTraining: {
    id: 'shipboardTraining',
    src: PMA_MEDIA.portOfKarachi,
    alt: 'Port of Karachi container cranes and maritime harbour at dusk',
    slotLabel: 'Port of Karachi Maritime Context',
    purpose: 'Homepage Training preview and maritime partner context (no vessel deck photo supplied)',
    sourceUrl: 'Owner-supplied maritime photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  heritageBuilding: {
    id: 'heritageBuilding',
    src: PMA_MEDIA.passingOutRedCarpet,
    alt: 'Official passing-out ceremony procession outside Quaid Block at Pakistan Marine Academy',
    slotLabel: 'Ceremonial Inspection at Quaid Block',
    purpose: 'Leadership & History page feature image',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  campusLocation: {
    id: 'campusLocation',
    src: PMA_MEDIA.mainGateHero,
    alt: 'Pakistan Marine Academy main gate entrance on Hawksbay Road, Mauripur, Karachi',
    slotLabel: 'Hawksbay Road Campus Entrance',
    purpose: 'Campus & Location and Facilities hero images',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  libraryResources: {
    id: 'libraryResources',
    src: PMA_MEDIA.classroomLecture,
    alt: 'Instructor conducting a classroom lecture at Pakistan Marine Academy (library photo pending)',
    slotLabel: 'Academic Classroom Instruction',
    purpose: 'Classroom & academic study resources (authentic library photograph pending)',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  alumniVisitorsHero: {
    id: 'alumniVisitorsHero',
    src: PMA_MEDIA.quaidBlockGroup,
    alt: 'Formal group photograph outside Quaid Block at Pakistan Marine Academy',
    slotLabel: 'Quaid Block Official Group',
    purpose: 'Alumni, Parents & Visitor Guide hero image',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  sportsHighlight: {
    id: 'sportsHighlight',
    src: PMA_MEDIA.basketballTrophy,
    alt: 'Interdivisional Basketball Championship trophy presentation at Pakistan Marine Academy',
    slotLabel: 'Basketball Championship Trophy',
    purpose: 'Sports highlight hero and homepage showcase carousel',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  waterSurvival: {
    id: 'waterSurvival',
    src: PMA_MEDIA.waterSurvivalPool,
    alt: 'Poolside water survival and inflatable liferaft safety drill at Pakistan Marine Academy',
    slotLabel: 'Water Survival & Liferaft Training',
    purpose: 'Safety & Survival Training feature visual',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  placementInterviews: {
    id: 'placementInterviews',
    src: PMA_MEDIA.placementInterviews,
    alt: 'Pakistan Marine Academy cadets interviewing with maritime recruiters during placement drive',
    slotLabel: 'Cadet Placement Drive Interviews',
    purpose: 'Shipboard training placement and career readiness section',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  drillTrophy: {
    id: 'drillTrophy',
    src: PMA_MEDIA.drillCompetitionTrophy,
    alt: 'Inter Divisional Drill Competition trophy presentation at Pakistan Marine Academy',
    slotLabel: 'Inter Divisional Drill Trophy',
    purpose: 'Cadet Rewards & Leadership page visual',
    sourceUrl: 'Owner-supplied PMA photograph',
    licenseStatus: 'Written publication permission pending confirmation',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
  admissionAd65: {
    id: 'admissionAd65',
    src: PMA_MEDIA.admissionAd65,
    alt: 'Official 65th Batch Admission Advertisement for Nautical (Deck) and Marine Engineering Cadets',
    slotLabel: '65th Batch Admission Advertisement',
    purpose: 'Admissions notice poster preview and Downloads reference',
    sourceUrl: 'Owner-supplied PMA official advertisement',
    licenseStatus: 'Official circular image (note: 2026 deadline dates shown)',
    isIllustrative: false,
    replacementStatus: 'Active verified PMA photo — rights confirmation pending',
  },
};

export const IMAGES = {
  heroCampus: ASSET_INVENTORY.heroCampus.src,
  aboutCampus: ASSET_INVENTORY.aboutCampus.src,
  bridgeSimulator: ASSET_INVENTORY.bridgeSimulator.src,
  engineWorkshop: ASSET_INVENTORY.engineWorkshop.src,
  graduationCadets: ASSET_INVENTORY.graduationCadets.src,
  athleticsField: ASSET_INVENTORY.athleticsField.src,
  cadetFormation: ASSET_INVENTORY.cadetFormation.src,
  shipboardTraining: ASSET_INVENTORY.shipboardTraining.src,
  heritageBuilding: ASSET_INVENTORY.heritageBuilding.src,
  campusLocation: ASSET_INVENTORY.campusLocation.src,
  libraryResources: ASSET_INVENTORY.libraryResources.src,
  alumniVisitorsHero: ASSET_INVENTORY.alumniVisitorsHero.src,
  sportsHighlight: ASSET_INVENTORY.sportsHighlight.src,
  waterSurvival: ASSET_INVENTORY.waterSurvival.src,
  placementInterviews: ASSET_INVENTORY.placementInterviews.src,
  drillTrophy: ASSET_INVENTORY.drillTrophy.src,
  admissionAd65: ASSET_INVENTORY.admissionAd65.src,
} as const;

/* ============================================================================
 * 4. NAVIGATION MENU — 8 MAIN NAVIGATION TABS & DROPDOWNS
 * ============================================================================ */
export interface NavChildItem {
  label: string;
  to: AppDestination;
  sectionId?: string;
}

export interface NavItemConfig {
  label: string;
  to: RoutePath;
  matchPrefixes: string[];
  alignRight?: boolean;
  children: NavChildItem[];
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    label: 'About',
    to: '/about',
    matchPrefixes: ['/about'],
    children: [
      { label: 'Academy Overview', to: '/about' },
      { label: 'History & Heritage', to: '/about/leadership', sectionId: 'history' },
      { label: 'Mission & Objectives', to: '/about', sectionId: 'mission' },
      { label: 'Leadership & Administration', to: '/about/leadership', sectionId: 'leadership' },
      { label: 'Campus & Location', to: '/waterfront' },
    ],
  },
  {
    label: 'Admissions',
    to: '/admissions',
    matchPrefixes: ['/admissions'],
    children: [
      { label: 'Admissions Overview', to: '/admissions' },
      { label: '5-Stage & 8-Step Process', to: '/admissions', sectionId: 'steps-8' },
      { label: 'Eligibility Criteria', to: '/admissions', sectionId: 'eligibility' },
      { label: 'Eligibility Checker', to: '/admissions', sectionId: 'eligibility-checker' },
      { label: 'NTS Exam & Test Centres', to: '/admissions', sectionId: 'nts-exam' },
      { label: 'Medical Examination', to: '/admissions', sectionId: 'medical' },
      { label: 'PET & Interview', to: '/admissions', sectionId: 'pet' },
      { label: 'Merit Lists & Joining', to: '/admissions', sectionId: 'merit-list' },
      { label: 'Prospectus & Ad', to: '/admissions', sectionId: 'prospectus' },
      { label: '8-Step Checklist', to: '/admissions/steps' },
      { label: 'Enquiry & Portal Status', to: '/admissions/apply' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    matchPrefixes: ['/academics'],
    children: [
      { label: 'Cadet Nautical Science', to: '/academics/programs', sectionId: 'nautical-science' },
      { label: 'Cadet Marine Engineering', to: '/academics/programs', sectionId: 'marine-engineering' },
      { label: 'GP-III Training', to: '/academics/programs', sectionId: 'gp-iii' },
      { label: 'Post-Sea Courses', to: '/academics/programs', sectionId: 'post-sea' },
      { label: 'Short & Mandatory Courses', to: '/academics/programs', sectionId: 'short-courses' },
      { label: 'Academic Information', to: '/academics' },
    ],
  },
  {
    label: 'Cadet Life',
    to: '/regimental-life',
    matchPrefixes: ['/regimental-life', '/athletics'],
    children: [
      { label: 'Cadet Life', to: '/regimental-life', sectionId: 'life-at-pma' },
      { label: 'Daily Schedule (Illustrative)', to: '/regimental-life', sectionId: 'daily-schedule' },
      { label: 'Cadet Houses', to: '/regimental-life', sectionId: 'cadet-houses' },
      { label: 'Cadet Rewards & Leadership', to: '/regimental-life/honor-board' },
      { label: 'Athletics & Sports', to: '/athletics' },
    ],
  },
  {
    label: 'Training',
    to: '/sea-year',
    matchPrefixes: ['/sea-year'],
    children: [
      { label: 'Pre-Sea Training', to: '/sea-year', sectionId: 'pre-sea' },
      { label: 'Practical & Seamanship Training', to: '/sea-year', sectionId: 'practical' },
      { label: 'Shipboard Training & Apprenticeship', to: '/sea-year/vessels' },
      { label: 'Career Progression', to: '/sea-year', sectionId: 'career-progression' },
      { label: 'Safety & Survival Training', to: '/sea-year', sectionId: 'safety' },
      { label: 'Post-Sea Training', to: '/sea-year', sectionId: 'post-sea' },
    ],
  },
  {
    label: 'Facilities',
    to: '/facilities',
    matchPrefixes: ['/facilities', '/waterfront'],
    alignRight: true,
    children: [
      { label: 'Campus & Accommodation', to: '/facilities', sectionId: 'accommodation' },
      { label: 'Bridge & Navigation Simulators', to: '/facilities', sectionId: 'bridge-sim' },
      { label: 'Engine Room Simulators', to: '/facilities', sectionId: 'engine-workshops' },
      { label: 'Laboratories', to: '/facilities', sectionId: 'laboratories' },
      { label: 'Classrooms & Library', to: '/facilities', sectionId: 'library' },
      { label: 'Sports & Recreation', to: '/facilities', sectionId: 'sports' },
      { label: 'Safety & Survival Pool', to: '/facilities', sectionId: 'medical' },
      { label: 'Training Infrastructure', to: '/facilities', sectionId: 'infrastructure' },
    ],
  },
  {
    label: 'Media',
    to: '/media',
    matchPrefixes: ['/media'],
    alignRight: true,
    children: [
      { label: 'All Media Albums', to: '/media' },
      { label: 'Cadet Batches', to: '/media' },
      { label: 'Passing-Out Ceremonies', to: '/media' },
      { label: 'Life at PMA', to: '/media' },
      { label: 'Cadet Houses', to: '/media' },
      { label: 'Training & Academics', to: '/media' },
      { label: 'Shipboard Training', to: '/media' },
      { label: 'Sports & Athletics', to: '/media' },
      { label: 'Institutional Activities', to: '/media' },
      { label: 'Official Events', to: '/media' },
    ],
  },
  {
    label: 'Downloads',
    to: '/downloads',
    matchPrefixes: ['/downloads'],
    alignRight: true,
    children: [
      { label: 'Admission Advertisements', to: '/downloads', sectionId: 'advertisements' },
      { label: 'Prospectus & Application Forms', to: '/downloads', sectionId: 'forms' },
      { label: 'Merit Lists & Joining Letters', to: '/downloads', sectionId: 'merit-lists' },
      { label: 'Course Curricula', to: '/downloads', sectionId: 'curricula' },
      { label: 'Training Documents', to: '/downloads', sectionId: 'training-docs' },
      { label: 'Official Notices', to: '/downloads', sectionId: 'notices' },
    ],
  },
];

/* ============================================================================
 * 5. CADET HOUSES & EDITABLE ILLUSTRATIVE DAILY SCHEDULE
 * ============================================================================ */
export interface CadetHouse {
  name: string;
  status: string;
  note: string;
  photoUrl?: string;
}

export const CADET_HOUSES: CadetHouse[] = [
  {
    name: 'Jinnah',
    status: 'Awaiting Authentic House Photo',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Iqbal',
    status: 'Awaiting Authentic House Photo',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Qasim',
    status: 'Awaiting Authentic House Photo',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Tippu',
    status: 'Awaiting Authentic House Photo',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Jauhar',
    status: 'Awaiting Authentic House Photo',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Liaqat',
    status: 'Awaiting Authentic House Photo',
    note: 'Additional house name supplied by project owner; confirm official list, spelling, and photography with PMA.',
  },
];

export type ScheduleCategory = 'Routine' | 'PT & Drill' | 'Academics' | 'Practical' | 'Sports' | 'Study';

export interface DailyScheduleItem {
  id: string;
  time: string;
  startTime?: string;
  endTime?: string;
  category?: ScheduleCategory;
  title: string;
  description: string;
  order?: number;
}

export const DAILY_SCHEDULE_DEFAULT: DailyScheduleItem[] = [
  {
    id: 'slot-1',
    time: '05:30 – 06:45 (Illustrative)',
    startTime: '05:30',
    endTime: '06:45',
    category: 'PT & Drill',
    title: 'Morning Muster & Physical Training',
    description:
      'Illustrative morning conditioning and drill session. Replace with official PMA timetable once supplied.',
    order: 1,
  },
  {
    id: 'slot-2',
    time: '07:00 – 07:45 (Illustrative)',
    startTime: '07:00',
    endTime: '07:45',
    category: 'Routine',
    title: 'Breakfast & Morning Inspection',
    description:
      'Illustrative breakfast and house inspection period prior to academic parade.',
    order: 2,
  },
  {
    id: 'slot-3',
    time: '08:00 – 13:00 (Illustrative)',
    startTime: '08:00',
    endTime: '13:00',
    category: 'Academics',
    title: 'Academic Classes & Simulator Sessions',
    description:
      'Lectures in Nautical Science or Marine Engineering alongside bridge, GMDSS, and engineering simulator instruction.',
    order: 3,
  },
  {
    id: 'slot-4',
    time: '13:00 – 14:15 (Illustrative)',
    startTime: '13:00',
    endTime: '14:15',
    category: 'Routine',
    title: 'Midday Break & Mess',
    description: 'Illustrative lunch and prayer break between academic and practical periods.',
    order: 4,
  },
  {
    id: 'slot-5',
    time: '14:15 – 16:15 (Illustrative)',
    startTime: '14:15',
    endTime: '16:15',
    category: 'Practical',
    title: 'Workshops, Laboratories & Seamanship',
    description:
      'Hands-on workshop practice, lab coursework, and practical seamanship sessions.',
    order: 5,
  },
  {
    id: 'slot-6',
    time: '16:30 – 18:00 (Illustrative)',
    startTime: '16:30',
    endTime: '18:00',
    category: 'Sports',
    title: 'Sports & Athletics Period',
    description:
      'Physical fitness, inter-house sports, and outdoor recreational training.',
    order: 6,
  },
  {
    id: 'slot-7',
    time: '19:30 – 21:30 (Illustrative)',
    startTime: '19:30',
    endTime: '21:30',
    category: 'Study',
    title: 'Dinner & Evening Study Period',
    description:
      'Illustrative dinner followed by supervised evening study and preparation.',
    order: 7,
  },
];

export const DAILY_SCHEDULE = DAILY_SCHEDULE_DEFAULT.map((s) => ({
  time: s.time,
  task: `${s.title} — ${s.description}`,
}));

/* ============================================================================
 * 6. MERCHANT NAVY CAREER PROGRESSION
 * ============================================================================ */
export interface CareerRankStep {
  rank: number;
  title: string;
  summary: string;
}

export const NAUTICAL_DECK_PROGRESSION: CareerRankStep[] = [
  {
    rank: 1,
    title: 'Deck Cadet',
    summary:
      'Initial shipboard training phase following pre-sea education, accumulating supervised bridge watchkeeping and deck sea service.',
  },
  {
    rank: 2,
    title: 'Third Officer',
    summary:
      'Junior officer of the watch (OOW) responsible for navigation watchkeeping, safety equipment checks, and emergency station duties.',
  },
  {
    rank: 3,
    title: 'Second Officer',
    summary:
      'Navigation officer overseeing passage planning, nautical charts, publications, bridge instruments, and watchkeeping duties.',
  },
  {
    rank: 4,
    title: 'Chief Officer',
    summary:
      'Senior deck officer managing cargo operations, vessel stability, deck crew leadership, maintenance, and shipboard safety.',
  },
  {
    rank: 5,
    title: 'Master (Captain)',
    summary:
      'Overall command of the vessel, crew, cargo, navigation, maritime compliance, and safe operations at sea.',
  },
];

export const MARINE_ENGINEERING_PROGRESSION: CareerRankStep[] = [
  {
    rank: 1,
    title: 'Engine Cadet',
    summary:
      'Entry-level trainee marine engineer following pre-sea education, completing supervised engine-room watchkeeping, machinery maintenance, and a structured Training Record Book (typically 6–12 months sea service).',
  },
  {
    rank: 2,
    title: 'Fourth Engineer',
    summary:
      'First certified operational rank (STCW III/1 · OICEW / CoC Class IV). Shares engine-room watches and manages auxiliary systems such as purifiers, air compressors, pumps, and fresh water generators.',
  },
  {
    rank: 3,
    title: 'Third Engineer',
    summary:
      'Operational engineer (STCW III/1 · OICEW) responsible for diesel generators (auxiliary engines), auxiliary boilers, fuel and lube oil systems, and assisting with bunkering operations.',
  },
  {
    rank: 4,
    title: 'Second Engineer',
    summary:
      'Management-level deputy (STCW III/2 · CoC Class II / First Assistant Engineer) overseeing the main propulsion engine, maintenance schedules, engine-room crew, and daily technical operations.',
  },
  {
    rank: 5,
    title: 'Chief Engineer',
    summary:
      'Highest technical rank onboard (STCW III/2 · CoC Class I Unlimited). Head of the engineering department, accountable to the Master for all machinery, fuel efficiency, safety, and MARPOL compliance.',
  },
];

/* ============================================================================
 * 7. ACADEMIC PROGRAMS & DEPARTMENTS
 * ============================================================================ */
export interface AcademicProgram {
  id: string;
  title: string;
  shortDesc: string;
  catalogDesc: string;
  credential: string;
  track: 'nautical' | 'engineering' | 'rating' | 'post-sea';
  icon: string;
  durationMeta: string;
  eligibilitySummary: string;
  admissionsScopeNote: string;
}

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'nautical-science',
    title: 'Nautical Science (Cadet Program)',
    shortDesc: 'Two-year residential pre-sea Associate Degree for deck cadets',
    catalogDesc:
      'Prepares aspiring Merchant Navy deck officers in navigation, seamanship, cargo operations, and maritime safety aligned with STCW standards. Affiliated with NED University of Engineering & Technology, Karachi.',
    credential: 'Associate Degree · NED University',
    track: 'nautical',
    icon: 'explore',
    durationMeta: '2 Years · Residential Pre-Sea',
    eligibilitySummary:
      'Unmarried male Pakistani citizens; F.Sc Pre-Engineering / A-Level equivalent (Maths, Physics, Chemistry) per current intake circular; STCW medical fitness.',
    admissionsScopeNote: 'Uses the Cadet Nautical Science & Marine Engineering NTS admission process.',
  },
  {
    id: 'marine-engineering',
    title: 'Marine Engineering (Cadet Program)',
    shortDesc: 'Two-year residential pre-sea Associate Degree for engine cadets',
    catalogDesc:
      'Prepares aspiring Merchant Navy engineer officers in marine propulsion, engine plants, thermodynamics, electrical systems, and workshop engineering. Affiliated with NED University of Engineering & Technology, Karachi.',
    credential: 'Associate Degree · NED University',
    track: 'engineering',
    icon: 'engineering',
    durationMeta: '2 Years · Residential Pre-Sea',
    eligibilitySummary:
      'Unmarried male Pakistani citizens; F.Sc Pre-Engineering / A-Level equivalent (Maths, Physics, Chemistry) per current intake circular; STCW medical fitness.',
    admissionsScopeNote: 'Uses the Cadet Nautical Science & Marine Engineering NTS admission process.',
  },
  {
    id: 'gp-iii',
    title: 'General Purpose-III (GP-III)',
    shortDesc: 'Pre-sea rating training delivered through Seamen Training Wing',
    catalogDesc:
      'Entry-level pre-sea crew training preparing general-purpose ratings for deck and engine-room duties in accordance with IMO/STCW safety standards. Exact current curriculum title and duration require PMA confirmation (recent notices cite 5 months; older references cite 1 year).',
    credential: 'Pre-Sea Rating · Seamen Training Wing',
    track: 'rating',
    icon: 'anchor',
    durationMeta: 'Confirm current duration with PMA',
    eligibilitySummary:
      'Male Pakistani citizens; Matriculation / SSC or equivalent — verify age, marks, and medical criteria against the latest official circular.',
    admissionsScopeNote:
      'Separate admission procedure from Cadet Nautical Science & Marine Engineering.',
  },
  {
    id: 'post-sea',
    title: 'Post-Sea & Professional Courses',
    shortDesc: 'Specialized STCW certification and refresher courses for seafarers',
    catalogDesc:
      'Delivered via PMA’s Seamen Training Wing (STW) and simulator facilities to support active seafarers with mandatory safety and competency courses. Current official course calendar and fee structure pending PMA confirmation.',
    credential: 'STCW / Professional Training',
    track: 'post-sea',
    icon: 'verified_user',
    durationMeta: 'Short-Course Schedule · Confirm with STW',
    eligibilitySummary: 'Varies by course and seafarer certification level.',
    admissionsScopeNote: 'Enrolled separately through the Seamen Training Wing — not via the cadet NTS process.',
  },
];

export const ACADEMIC_DEPARTMENTS = [
  {
    name: 'Nautical Studies',
    desc: 'Navigation, seamanship, watchkeeping, meteorology, and maritime safety instruction. [PMA confirmation required for official department title.]',
  },
  {
    name: 'Marine Engineering',
    desc: 'Marine propulsion, engine plant systems, thermodynamics, electrical engineering, and workshop practice.',
  },
  {
    name: 'Seamen Training Wing (STW)',
    desc: 'Co-located on campus; delivers GP-III pre-sea rating training and post-sea professional courses.',
  },
  {
    name: 'Basic Sciences & Humanities',
    desc: '[PMA confirmation required: Confirm official department names for mathematics, physics, IT, and English/communications faculty.]',
  },
  {
    name: 'Simulators & Technical Labs',
    desc: 'Transas Full Mission Bridge Simulator, Engine Room Control Simulator, and GMDSS training facilities supporting STCW practical competencies.',
  },
  {
    name: 'Physical Training & Discipline',
    desc: 'Supports cadet physical readiness, drill, swimming/water safety, and sports supervision. [Confirm official wing title with PMA.]',
  },
];

export const TRAINING_PROGRESSION = [
  {
    year: 'Phase 1 · Residential Pre-Sea Study',
    desc: 'Two-year residential Associate Degree instruction at PMA Karachi in Nautical Science or Marine Engineering (affiliated with NED University of Engineering & Technology).',
  },
  {
    year: 'Phase 2 · Practical Workshops & Simulators',
    desc: 'Structured hands-on exercises inside campus engine room simulators, Full Mission Bridge, and GMDSS facilities aligned with STCW standards.',
  },
  {
    year: 'Phase 3 · Post-Academy Sea / Workshop Training',
    desc: 'Graduates progress toward mandatory sea-time or workshop apprenticeship arrangements with national carriers/port authorities as regulated for statutory certification. [Verify current placement pathways with PMA.]',
  },
];

/* ============================================================================
 * 8. ADMISSIONS — CANONICAL 5-STAGE OVERVIEW & 8-STEP DETAILED PROCESS
 * ============================================================================ */
export interface AdmissionStageOverview {
  stage: number;
  title: string;
  summary: string;
}

export const ADMISSION_STAGES: AdmissionStageOverview[] = [
  { stage: 1, title: 'Application', summary: 'Submit official intake application and required fee.' },
  { stage: 2, title: 'NTS Entrance Examination', summary: 'Appear at assigned NTS centre with admit slip.' },
  { stage: 3, title: 'Medical Fitness Examination', summary: 'Complete STCW/PMA medical & colour-vision screening.' },
  { stage: 4, title: 'PET & Interview', summary: 'Physical Efficiency Test and personal interview.' },
  { stage: 5, title: 'Final Merit & Joining', summary: 'Selection list, fee payment, and Academy reporting.' },
];

export interface AdmissionStep {
  number: number;
  title: string;
  overviewDesc: string;
  checklistDesc: string;
  note?: string;
}

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    number: 1,
    title: 'Review Eligibility Criteria',
    overviewDesc:
      'Verify citizenship, marital status, age cutoff by domicile, academic qualifications (F.Sc / A-Level), and colour-vision requirements in the official admission notice.',
    checklistDesc: 'Confirm you meet all eligibility rules for the active intake cycle.',
  },
  {
    number: 2,
    title: 'Submit Application',
    overviewDesc:
      'Complete and submit the official application for Cadet Nautical Science or Cadet Marine Engineering along with the prescribed examination fee and documents.',
    checklistDesc: 'Submit official application form, documents, and bank draft/fee.',
  },
  {
    number: 3,
    title: 'Download Admit / Roll Number Slip',
    overviewDesc:
      'Download and print your NTS roll-number slip once released (normally approximately 1 to 1.5 weeks prior to the test — editable per cycle; NTS schedule governs).',
    checklistDesc: 'Print roll-number slip and verify your assigned centre and timing.',
  },
  {
    number: 4,
    title: 'Appear at Assigned NTS Centre',
    overviewDesc:
      'Sit the National Testing Service (NTS) entrance examination at the city and venue printed on your roll-number slip.',
    checklistDesc: 'Attend NTS exam with original CNIC/B-Form and roll-number slip.',
  },
  {
    number: 5,
    title: 'Medical Fitness Examination',
    overviewDesc:
      'Candidates who qualify the NTS entrance examination undergo the mandatory medical fitness examination per PMA and IMO/STCW maritime standards.',
    checklistDesc: 'Complete medical fitness and colour-vision evaluation at designated authority.',
  },
  {
    number: 6,
    title: 'Physical Efficiency Test (PET) & Interview',
    overviewDesc:
      'Candidates cleared medically proceed to the Physical Efficiency Test (1.6 km run, push-ups, sit-ups, chin-ups) and personal interview — normally held at the same centre, on the same day or the following day.',
    checklistDesc: 'Attend PET and personal interview per your official PMA call letter.',
  },
  {
    number: 7,
    title: 'Final Merit / Selected List',
    overviewDesc:
      'Following completion of examination, medical, PET, and interview stages, Pakistan Marine Academy publishes the final merit list of selected candidates.',
    checklistDesc: 'Check official PMA announcements for the final selected-candidates list.',
  },
  {
    number: 8,
    title: 'Joining & Reporting Instructions',
    overviewDesc:
      'Selected candidates complete prescribed admission fee payment, submit joining acknowledgement, and report to PMA Karachi as instructed in the official call letter.',
    checklistDesc: 'Pay joining dues, send acknowledgement, and report on the specified date.',
  },
];

export const GP_III_ADMISSIONS_NOTICE = {
  heading: 'GP-III Admissions (Separate Procedure)',
  summary:
    'The Cadet Nautical Science and Cadet Marine Engineering NTS entrance process described above does NOT automatically apply to the General Purpose-III (GP-III) program.',
  status:
    '[PMA confirmation required: Current official GP-III admission procedure, intake dates, required forms, age limits, and fee structure.]',
};

/* ============================================================================
 * 9. NEWS, NOTICES, DOWNLOADS, DOCUMENTS, INQUIRIES & AUDIT TYPES
 * ============================================================================ */
export type NewsCategory = 'all' | 'admissions' | 'academy' | 'downloads';

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  fullText: string;
  audienceLabel: string;
  category: Exclude<NewsCategory, 'all'>;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'official-intake-65',
    date: '65th Batch Notice',
    title: '65th Batch Cadet Admission Advertisement (2027–28 Session Reference)',
    summary:
      'Published admission notice image for Nautical (Deck) and Marine Engineering Cadets (75 seats each). Note: deadline shown on poster (23 July 2026) has passed.',
    fullText:
      'Reference poster supplied from official PMA announcements for the 65th Batch (Academic Session 2027–28). Verify any new or extended official intake circular directly on pakistanmarineacademy.edu.pk and nts.org.pk.',
    audienceLabel: 'Admissions Reference',
    category: 'admissions',
  },
  {
    id: 'merit-list-placeholder',
    date: 'Verification Pending',
    title: 'Final Merit Lists & Joining Letters',
    summary:
      'Editable slot for official PMA merit lists (Cadet Nautical Science, Marine Engineering, and GP-III cohorts).',
    fullText:
      'Official batch merit lists and admission letters are published via pakistanmarineacademy.edu.pk. Add verified official links or authorized PDFs via the Downloads section or Admin CMS.',
    audienceLabel: 'Status: Awaiting Official PDF',
    category: 'admissions',
  },
  {
    id: 'academy-events-placeholder',
    date: 'STW Course Announcements',
    title: 'Short & Mandatory Maritime Safety Courses (MARPOL, Firefighting, Ladies Courses)',
    summary:
      'Verified Seamen Training Wing course posters available in the Media Centre covering MARPOL, Basic Firefighting, Risk Management at Port, and Women in Maritime courses.',
    fullText:
      'Confirm upcoming dates, fees, and registration seats directly with PMA Seamen Training Wing (021-99241201-5).',
    audienceLabel: 'STW Course Notice',
    category: 'academy',
  },
  {
    id: 'stw-gp3-placeholder',
    date: 'Verification Pending',
    title: 'Seamen Training Wing (STW) & GP-III Schedule',
    summary:
      'Editable slot for official GP-III intake notices and post-sea professional course calendars.',
    fullText:
      'Because GP-III and post-sea courses operate on a separate schedule from the Cadet intake, place verified STW circulars and course calendars here.',
    audienceLabel: 'Status: Awaiting official notice',
    category: 'downloads',
  },
  {
    id: 'alumni-macoba-placeholder',
    date: 'Verification Pending',
    title: 'Alumni & Maritime Community Updates',
    summary:
      'Editable slot for verified updates relevant to graduates, parents, and maritime industry partners.',
    fullText:
      'Replace this placeholder with verified announcements concerning alumni gatherings, industry seminars, or parent visitor guidelines approved by Pakistan Marine Academy.',
    audienceLabel: 'Community Notice',
    category: 'academy',
  },
];

export type DownloadSectionId =
  | 'advertisements'
  | 'forms'
  | 'merit-lists'
  | 'curricula'
  | 'training-docs'
  | 'notices';

export interface DownloadCategoryMeta {
  id: DownloadSectionId;
  title: string;
  description: string;
  icon: string;
}

export const DOWNLOAD_CATEGORIES: DownloadCategoryMeta[] = [
  {
    id: 'advertisements',
    title: 'Admission Advertisements',
    description:
      'Official intake advertisements for Cadet Nautical Science, Cadet Marine Engineering, and separate GP-III batches.',
    icon: 'campaign',
  },
  {
    id: 'forms',
    title: 'Prospectus & Application Forms',
    description:
      'Official academy prospectus, cadet application packets, and Seamen Training Wing (STW) application forms.',
    icon: 'description',
  },
  {
    id: 'merit-lists',
    title: 'Merit Lists & Joining Letters',
    description:
      'Published final selection lists, call letters, and reporting instructions released by Pakistan Marine Academy.',
    icon: 'fact_check',
  },
  {
    id: 'curricula',
    title: 'Course Curricula',
    description:
      'NED University-affiliated Associate Degree outlines and STW course syllabus documents.',
    icon: 'menu_book',
  },
  {
    id: 'training-docs',
    title: 'Training Documents',
    description:
      'Medical & STCW fitness guidelines, safety training instructions, and apprenticeship documentation templates.',
    icon: 'shield',
  },
  {
    id: 'notices',
    title: 'Official Notices',
    description:
      'General circulars, schedule amendments, and announcements issued by PMA authorities.',
    icon: 'notifications',
  },
];

export interface DocumentAssetItem {
  id: string;
  sectionId: DownloadSectionId;
  title: string;
  category: string;
  description: string;
  href: string;
  storagePath?: string;
  fileSize?: string;
  published: boolean;
}

export interface DownloadItem {
  id: string;
  sectionId: DownloadSectionId;
  title: string;
  category: string;
  status: 'Awaiting Official PDF' | 'Available';
  href: string;
  description: string;
}

export const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    id: 'dl-cadet-ad',
    sectionId: 'advertisements',
    title: '65th Batch Cadet Admission Advertisement (Image Reference — 2027–28 Session)',
    category: 'Admission Advertisements',
    status: 'Available',
    href: PMA_MEDIA.admissionAd65,
    description:
      'Official admission advertisement poster image (note: deadline printed as 23 July 2026 has passed; replace with next official PDF when released).',
  },
  {
    id: 'dl-gp3-ad',
    sectionId: 'advertisements',
    title: 'GP-III Intake Advertisement (Seamen Training Wing — Separate Process)',
    category: 'Admission Advertisements',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Separate from cadet admissions; upload verified GP-III advertisement when released.',
  },
  {
    id: 'dl-cadet-form',
    sectionId: 'forms',
    title: 'Cadet Application Form (Nautical Science & Marine Engineering)',
    category: 'Prospectus & Application Forms',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Attach the verified current-batch PDF or official NTS application portal URL.',
  },
  {
    id: 'dl-prospectus',
    sectionId: 'forms',
    title: 'Official Academy Prospectus / Information Brochure',
    category: 'Prospectus & Application Forms',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Manage the downloadable prospectus PDF from the Admin Dashboard.',
  },
  {
    id: 'dl-gp3-form',
    sectionId: 'forms',
    title: 'GP-III & Post-Sea Training Application Forms (STW)',
    category: 'Prospectus & Application Forms',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Separate Seamen Training Wing application forms — awaiting official document.',
  },
  {
    id: 'dl-merit-list',
    sectionId: 'merit-lists',
    title: 'Selected Candidates Final Merit List',
    category: 'Merit Lists & Joining Letters',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Link verified official merit list PDFs released on pakistanmarineacademy.edu.pk.',
  },
  {
    id: 'dl-joining-letter',
    sectionId: 'merit-lists',
    title: 'Joining & Reporting Instructions Template',
    category: 'Merit Lists & Joining Letters',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Placeholder for official joining instructions issued alongside call letters.',
  },
  {
    id: 'dl-academic-calendar',
    sectionId: 'curricula',
    title: 'Academic Calendar & Associate Degree Syllabus Outlines',
    category: 'Course Curricula',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Placeholder for current semester calendar and NED-affiliated course outlines.',
  },
  {
    id: 'dl-gp3-syllabus',
    sectionId: 'curricula',
    title: 'GP-III & Post-Sea Course Curriculum Guide',
    category: 'Course Curricula',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Confirm current syllabus structure and duration with the Seamen Training Wing.',
  },
  {
    id: 'dl-medical-guide',
    sectionId: 'training-docs',
    title: 'Medical & STCW Fitness Guidelines',
    category: 'Training Documents',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Placeholder for official medical fitness instructions issued with call letters.',
  },
  {
    id: 'dl-apprenticeship-doc',
    sectionId: 'training-docs',
    title: 'Shipboard / Workshop Apprenticeship Guidance',
    category: 'Training Documents',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Placeholder for verified sea-time and workshop training documentation.',
  },
  {
    id: 'dl-general-notice',
    sectionId: 'notices',
    title: 'Current Official Academy Notices & Circulars',
    category: 'Official Notices',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Replace with verified PDF circulars issued by PMA administration.',
  },
];

export type InquiryCategory =
  | 'Cadet Admissions'
  | 'GP-III / STW'
  | 'Post-Sea Courses'
  | 'General / Campus Visit'
  | 'Media / Press';

export type InquiryStatus = 'new' | 'in_review' | 'answered' | 'closed';

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  category: InquiryCategory;
  subject: string;
  message: string;
  status: InquiryStatus;
  assignedTo?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface InquiryResponseRecord {
  id: string;
  inquiryId: string;
  note: string;
  deliveryMode: 'internal_note' | 'manual_email_logged';
  respondedBy: string;
  respondedByEmail: string;
  createdAt?: unknown;
}

export interface AuditLogRecord {
  id: string;
  action: string;
  targetType: string;
  targetId: string;
  summary: string;
  actorUid: string;
  actorEmail: string;
  createdAt?: unknown;
}

/* ============================================================================
 * 10. MEDIA CENTRE — ALBUM CATEGORIES & VISUALLY VERIFIED REAL PMA ALBUMS
 * ============================================================================ */
export const MEDIA_CATEGORIES = [
  'Cadet Batches',
  'Passing-Out Ceremonies',
  'Life at PMA',
  'Cadet Houses',
  'Training & Academics',
  'Shipboard Training',
  'Sports & Athletics',
  'Official Events',
  'Institutional Activities',
] as const;

export type MediaCategory = (typeof MEDIA_CATEGORIES)[number];
export type MediaItemType = 'photo' | 'video';

export interface MediaGalleryItem {
  id: string;
  type: MediaItemType;
  title: string;
  caption: string;
  alt: string;
  url: string;
  posterUrl?: string;
  storagePath?: string;
  youtubeId?: string;
  dateLabel: string;
  featured?: boolean;
  published?: boolean;
  isIllustrative: boolean;
  sortOrder?: number;
}

export interface MediaAlbum {
  id: string;
  title: string;
  category: MediaCategory;
  description: string;
  batchId?: string;
  eventDate: string;
  coverUrl: string;
  coverStoragePath?: string;
  isIllustrative: boolean;
  published: boolean;
  photoCount: number;
  videoCount: number;
  sortOrder?: number;
}

export const DEFAULT_MEDIA_ALBUMS: MediaAlbum[] = [
  {
    id: 'passing-out-ceremonies',
    title: 'Passing-Out Ceremonies',
    category: 'Passing-Out Ceremonies',
    description: 'Ceremonial passing-out parade contingents, house flags, and official inspections at Quaid Block.',
    eventDate: '',
    coverUrl: PMA_MEDIA.passingOutParade,
    isIllustrative: false,
    published: true,
    photoCount: 3,
    videoCount: 0,
    sortOrder: 1,
  },
  {
    id: 'training-and-academics',
    title: 'Training, Simulators & Safety',
    category: 'Training & Academics',
    description: 'Transas Full Mission Bridge Simulator, Engine Room Control Simulator, classroom instruction, and water survival training.',
    eventDate: '',
    coverUrl: PMA_MEDIA.bridgeSimulator,
    isIllustrative: false,
    published: true,
    photoCount: 5,
    videoCount: 3,
    sortOrder: 2,
  },
  {
    id: 'life-at-pma',
    title: 'Life at PMA & Parade Grounds',
    category: 'Life at PMA',
    description: 'Campus entrance, parade formations, cadet drill presentations, and Quaid Block highlights.',
    eventDate: '',
    coverUrl: PMA_MEDIA.paradeFormation,
    isIllustrative: false,
    published: true,
    photoCount: 4,
    videoCount: 0,
    sortOrder: 3,
  },
  {
    id: 'sports-and-athletics',
    title: 'Sports & Athletics',
    category: 'Sports & Athletics',
    description: 'Inter-divisional basketball, trophy presentations, and athletic awards at PMA Karachi.',
    eventDate: '',
    coverUrl: PMA_MEDIA.basketballGame,
    isIllustrative: false,
    published: true,
    photoCount: 4,
    videoCount: 0,
    sortOrder: 4,
  },
  {
    id: 'placement-and-maritime',
    title: 'Placement Drive & Maritime Context',
    category: 'Shipboard Training',
    description: 'Cadet Placement Drive recruiter interviews and Port of Karachi harbour context. (Authentic vessel deck photos pending.)',
    eventDate: '',
    coverUrl: PMA_MEDIA.placementInterviews,
    isIllustrative: false,
    published: true,
    photoCount: 2,
    videoCount: 0,
    sortOrder: 5,
  },
  {
    id: 'official-events',
    title: 'Official Events & Posters',
    category: 'Official Events',
    description: 'Admission notice poster, STW course posters (MARPOL, Firefighting, Port Risk Management), and ministry events.',
    eventDate: '',
    coverUrl: PMA_MEDIA.admissionAd65,
    isIllustrative: false,
    published: true,
    photoCount: 6,
    videoCount: 0,
    sortOrder: 6,
  },
  {
    id: 'institutional-activities',
    title: 'Institutional Activities',
    category: 'Institutional Activities',
    description: 'Delegations, group portraits outside Quaid Block, and inter-divisional drill honours.',
    eventDate: '',
    coverUrl: PMA_MEDIA.quaidBlockGroup,
    isIllustrative: false,
    published: true,
    photoCount: 2,
    videoCount: 0,
    sortOrder: 7,
  },
  {
    id: '65th-cadet-batch',
    title: '65th Cadet Batch',
    category: 'Cadet Batches',
    description: 'Album reserved for verified batch-attributed photography of the 65th Cadet Batch (currently awaiting batch-verified uploads).',
    batchId: '65th Cadet Batch',
    eventDate: '',
    coverUrl: PMA_MEDIA.mainGateHero,
    isIllustrative: false,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 8,
  },
  {
    id: '64th-cadet-batch',
    title: '64th Cadet Batch',
    category: 'Cadet Batches',
    description: 'Album reserved for verified batch-attributed photography of the 64th Cadet Batch.',
    batchId: '64th Cadet Batch',
    eventDate: '',
    coverUrl: PMA_MEDIA.quaidBlockExterior,
    isIllustrative: false,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 9,
  },
  {
    id: 'cadet-houses-album',
    title: 'Cadet Houses',
    category: 'Cadet Houses',
    description: 'Dedicated slots for Jinnah, Iqbal, Qasim, Tippu, Jauhar, and Liaqat Houses. (Zero authentic house photos supplied yet.)',
    eventDate: '',
    coverUrl: PMA_MEDIA.quaidBlockExterior,
    isIllustrative: false,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 10,
  },
];

export const DEFAULT_ALBUM_ITEMS: Record<string, MediaGalleryItem[]> = {
  'passing-out-ceremonies': [
    {
      id: 'pop-marching',
      type: 'photo',
      title: 'Ceremonial Passing-Out Parade Contingent',
      caption: 'Cadets marching in ceremonial white uniform with swords and house flags (Qasim, Jauhar visible).',
      alt: 'Cadets marching in ceremonial white uniform with swords and house flags',
      url: PMA_MEDIA.passingOutParade,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 1,
    },
    {
      id: 'pop-redcarpet',
      type: 'photo',
      title: 'Official Passing-Out Inspection at Quaid Block',
      caption: 'Ceremonial arrival on red carpet before Quaid Block.',
      alt: 'Officials walking on red carpet in front of Quaid Block',
      url: PMA_MEDIA.passingOutRedCarpet,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 2,
    },
    {
      id: 'pop-salute',
      type: 'photo',
      title: 'Cadets Saluting on Parade Square',
      caption: 'Uniformed cadet contingent performing drill salute.',
      alt: 'Cadets saluting in white uniform on parade ground',
      url: PMA_MEDIA.paradeMarchingSalute,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 3,
    },
  ],
  'training-and-academics': [
    {
      id: 'trn-bridge-sim',
      type: 'photo',
      title: 'Transas Full Mission Bridge Simulator',
      caption: 'Cadets and officers inspecting the curved-screen navigation bridge simulator.',
      alt: 'Transas Full Mission Bridge Simulator at Pakistan Marine Academy',
      url: PMA_MEDIA.bridgeSimulator,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 1,
    },
    {
      id: 'trn-engine-sim',
      type: 'photo',
      title: 'Engine Room Control Simulator',
      caption: 'Engineering control consoles and monitoring switchboards for Marine Engineering instruction.',
      alt: 'Engine Room Control Simulator consoles at Pakistan Marine Academy',
      url: PMA_MEDIA.engineRoomSimulator,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 2,
    },
    {
      id: 'trn-classroom',
      type: 'photo',
      title: 'Academic Classroom Lecture',
      caption: 'Classroom teaching session at PMA Karachi.',
      alt: 'Instructor lecturing seated students in PMA classroom',
      url: PMA_MEDIA.classroomLecture,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 3,
    },
    {
      id: 'trn-officer-brief',
      type: 'photo',
      title: 'Officer Instructional Briefing',
      caption: 'Uniformed instructor conducting a briefing session in lecture room.',
      alt: 'Uniformed officer instructing class at PMA',
      url: PMA_MEDIA.classroomOfficerBrief,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 4,
    },
    {
      id: 'trn-water-survival',
      type: 'photo',
      title: 'Pool Water-Survival & Liferaft Drill',
      caption: 'Personal survival techniques training with inflatable liferaft in the campus pool.',
      alt: 'Water survival and inflatable liferaft pool drill',
      url: PMA_MEDIA.waterSurvivalPool,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 5,
    },
    ...TRAINING_VIDEOS.map((vid, idx) => ({
      id: `trn-vid-${vid.id}`,
      type: 'video' as const,
      title: vid.title,
      caption: vid.description,
      alt: `${vid.title} video at Pakistan Marine Academy`,
      url: '',
      posterUrl: vid.posterUrl ?? `https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`,
      youtubeId: vid.youtubeId,
      dateLabel: vid.categoryLabel,
      isIllustrative: false,
      sortOrder: 6 + idx,
    })),
  ],
  'life-at-pma': [
    {
      id: 'life-gate',
      type: 'photo',
      title: 'PMA Main Gate & Anchor Monument',
      caption: 'Main entrance to Pakistan Marine Academy at Hawksbay Road, Mauripur, Karachi.',
      alt: 'Pakistan Marine Academy main gate and anchor monument',
      url: PMA_MEDIA.mainGateHero,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 1,
    },
    {
      id: 'life-quaid-block',
      type: 'photo',
      title: 'Quaid Block Building Exterior',
      caption: 'Main academic/administrative frontage with six flags displayed.',
      alt: 'Quaid Block exterior at Pakistan Marine Academy',
      url: PMA_MEDIA.quaidBlockExterior,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 2,
    },
    {
      id: 'life-formation',
      type: 'photo',
      title: 'Parade Ground Drill Formation',
      caption: 'Cadets standing in formation saluting on the parade square.',
      alt: 'Cadets saluting in formation on parade ground',
      url: PMA_MEDIA.paradeFormation,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 3,
    },
    {
      id: 'life-plaque',
      type: 'photo',
      title: 'Cadets & Instructors Group with Plaque',
      caption: 'Cadet contingent posed with instructors after drill activity.',
      alt: 'Cadets and instructors holding plaque on parade ground',
      url: PMA_MEDIA.cadetsPlaqueGroup,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 4,
    },
  ],
  'sports-and-athletics': [
    {
      id: 'sp-basketball',
      type: 'photo',
      title: 'Outdoor Basketball Match',
      caption: 'Cadets participating in basketball competition on campus courts.',
      alt: 'Cadets playing basketball at PMA Karachi',
      url: PMA_MEDIA.basketballGame,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 1,
    },
    {
      id: 'sp-trophy',
      type: 'photo',
      title: 'Interdivisional Basketball Championship Trophy',
      caption: 'Awarding of the Interdivisional Basketball Championship winner trophy.',
      alt: 'Interdivisional basketball trophy presentation',
      url: PMA_MEDIA.basketballTrophy,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 2,
    },
    {
      id: 'sp-medals',
      type: 'photo',
      title: 'Athletics Medal Presentation',
      caption: 'Medal presentation recognizing cadet sportsmanship and fitness.',
      alt: 'Officer presenting medal to cadet outdoors',
      url: PMA_MEDIA.sportsMedalAward,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 3,
    },
    {
      id: 'sp-group',
      type: 'photo',
      title: 'Sports Event Group Photograph',
      caption: 'Cadets and officers gathered following inter-divisional sports.',
      alt: 'Group photo of cadets and officers at sports event',
      url: PMA_MEDIA.sportsGroup,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 4,
    },
  ],
  'placement-and-maritime': [
    {
      id: 'plc-interviews',
      type: 'photo',
      title: 'Cadet Placement Drive Interviews',
      caption: 'Graduating cadets interviewing with visiting maritime shipping recruiters.',
      alt: 'Cadets interviewing during PMA placement drive',
      url: PMA_MEDIA.placementInterviews,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 1,
    },
    {
      id: 'plc-port',
      type: 'photo',
      title: 'Port of Karachi Maritime Context',
      caption: 'Container terminals and harbour cranes at Port of Karachi representing Pakistan’s commercial maritime gateway.',
      alt: 'Port of Karachi container cranes at dusk',
      url: PMA_MEDIA.portOfKarachi,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 2,
    },
  ],
  'official-events': [
    {
      id: 'evt-ad-65',
      type: 'photo',
      title: '65th Batch Official Admission Advertisement',
      caption: 'Nautical (Deck) & Marine Engineering Cadets — Academic Session 2027–28 (note: 2026 deadline dates printed).',
      alt: 'Official 65th Batch PMA Admission Advertisement',
      url: PMA_MEDIA.admissionAd65,
      dateLabel: '2026 Notice',
      isIllustrative: false,
      sortOrder: 1,
    },
    {
      id: 'evt-forum',
      type: 'photo',
      title: 'Pakistan–Maldives Business Forum Address',
      caption: 'Federal Minister for Maritime Affairs addressing the forum (21 December 2026).',
      alt: 'Minister addressing Pakistan-Maldives Business Forum',
      url: PMA_MEDIA.businessForumAddress,
      dateLabel: 'Dec 2026',
      isIllustrative: false,
      sortOrder: 2,
    },
    {
      id: 'evt-marpol',
      type: 'photo',
      title: 'MARPOL Course Announcement Poster',
      caption: 'Seamen Training Wing course poster (August 2026).',
      alt: 'PMA MARPOL Course announcement poster',
      url: PMA_MEDIA.marpolPoster,
      dateLabel: 'Aug 2026',
      isIllustrative: false,
      sortOrder: 3,
    },
    {
      id: 'evt-ladies-fire',
      type: 'photo',
      title: 'Ladies Only Basic Fire Fighting Course Poster',
      caption: 'STW safety course poster (December 2026).',
      alt: 'Ladies Only Basic Fire Fighting Course poster',
      url: PMA_MEDIA.ladiesFirePoster,
      dateLabel: 'Dec 2026',
      isIllustrative: false,
      sortOrder: 4,
    },
    {
      id: 'evt-ladies-sched',
      type: 'photo',
      title: 'Ladies Maritime & Safety Courses Schedule (Jan–Feb 2027)',
      caption: 'Course calendar poster issued for women in the maritime sector.',
      alt: 'Ladies Maritime and Safety Courses schedule poster',
      url: PMA_MEDIA.ladiesSchedulePoster,
      dateLabel: 'Jan–Feb 2027',
      isIllustrative: false,
      sortOrder: 5,
    },
    {
      id: 'evt-risk',
      type: 'photo',
      title: 'Risk Management at Port Course Poster',
      caption: 'Short course poster (August 2026).',
      alt: 'Risk Management at Port course poster',
      url: PMA_MEDIA.riskMgmtPoster,
      dateLabel: 'Aug 2026',
      isIllustrative: false,
      sortOrder: 6,
    },
  ],
  'institutional-activities': [
    {
      id: 'inst-drill-trophy',
      type: 'photo',
      title: 'Inter Divisional Drill Competition Trophy',
      caption: 'Presentation of the Inter Divisional Drill Competition award.',
      alt: 'Inter Divisional Drill Competition trophy presentation',
      url: PMA_MEDIA.drillCompetitionTrophy,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 1,
    },
    {
      id: 'inst-quaid-group',
      type: 'photo',
      title: 'Formal Delegation Group at Quaid Block',
      caption: 'Group photograph outside Quaid Block following official visit.',
      alt: 'Group photograph outside Quaid Block sign',
      url: PMA_MEDIA.quaidBlockGroup,
      dateLabel: '',
      isIllustrative: false,
      sortOrder: 2,
    },
  ],
};

/* ============================================================================
 * 11. FACILITIES SECTIONS (SHORE-BASED — NO SHIP FLEET OWNERSHIP)
 * ============================================================================ */
export interface FacilitySectionItem {
  id: string;
  title: string;
  kicker: string;
  description: string;
  verificationNote: string;
  image: string;
  imageAlt: string;
  icon: string;
}

export const FACILITIES_SECTIONS: FacilitySectionItem[] = [
  {
    id: 'accommodation',
    title: 'Campus & Accommodation',
    kicker: 'RESIDENTIAL CAMPUS · HAWKSBAY ROAD, KARACHI',
    description:
      'Pakistan Marine Academy occupies an approximately 136-acre shore-based campus at Hawksbay Road, Mauripur, Karachi, providing residential cadet hostel accommodation organized by house/division, mess halls, and administrative blocks.',
    verificationNote: 'Confirm current hostel capacity, house assignments, and renovation status with PMA.',
    image: PMA_MEDIA.quaidBlockExterior,
    imageAlt: 'Quaid Block exterior building at Pakistan Marine Academy',
    icon: 'apartment',
  },
  {
    id: 'bridge-sim',
    title: 'Bridge & Navigation Simulators',
    kicker: 'DECK OFFICER TRAINING INFRASTRUCTURE',
    description:
      'Shore-based Transas Full Mission Bridge Simulator supporting shiphandling, radar/ARPA watchkeeping, bridge resource management, and GMDSS communications aligned with STCW competency requirements.',
    verificationNote: 'Confirm current simulator software versions and station count with PMA.',
    image: PMA_MEDIA.bridgeSimulator,
    imageAlt: 'Transas Full Mission Bridge Simulator at Pakistan Marine Academy',
    icon: 'explore',
  },
  {
    id: 'engine-workshops',
    title: 'Engine Room Simulators & Workshops',
    kicker: 'MARINE PROPULSION & CONTROL SYSTEMS',
    description:
      'Campus Engine Room and Power Control Simulator suites enabling practical instruction in propulsion machinery, thermodynamics, switchboards, and watchkeeping. (Dedicated workshop photo pending.)',
    verificationNote: 'Confirm current machinery models and workshop inventory with PMA.',
    image: PMA_MEDIA.engineRoomSimulator,
    imageAlt: 'Engine Room Control Simulator consoles at Pakistan Marine Academy',
    icon: 'precision_manufacturing',
  },
  {
    id: 'laboratories',
    title: 'Academic Instruction & Labs',
    kicker: 'APPLIED SCIENCE & TECHNICAL INSTRUCTION',
    description:
      'Instructional classrooms and applied laboratories supporting physics, electrical/electronics fundamentals, seamanship, and coursework affiliated with NED University of Engineering & Technology.',
    verificationNote: '[PMA confirmation required: Official list of active academic laboratories and capacities.]',
    image: PMA_MEDIA.classroomOfficerBrief,
    imageAlt: 'Uniformed officer instructing class at Pakistan Marine Academy',
    icon: 'science',
  },
  {
    id: 'library',
    title: 'Classrooms & Library Facilities',
    kicker: 'LEARNING & DIGITAL RESOURCES',
    description:
      'Academic lecture halls, library, and computing resources supporting deck and engineering study, IMO/STCW reference material, and maritime examination preparation. (Authentic library photograph pending.)',
    verificationNote: '[PMA confirmation required: Current library collection size, reading hours, and digital journal access.]',
    image: PMA_MEDIA.classroomLecture,
    imageAlt: 'Classroom lecture at Pakistan Marine Academy',
    icon: 'local_library',
  },
  {
    id: 'sports',
    title: 'Sports & Recreation',
    kicker: 'PHYSICAL FITNESS & INTER-HOUSE ACTIVITIES',
    description:
      'Outdoor parade square, basketball courts, and athletic grounds supporting daily physical conditioning, drill, and inter-divisional sports tournaments.',
    verificationNote: '[PMA confirmation required: Current list of active sports facilities and tournament schedules.]',
    image: PMA_MEDIA.basketballGame,
    imageAlt: 'Cadets playing outdoor basketball at Pakistan Marine Academy',
    icon: 'directions_run',
  },
  {
    id: 'medical',
    title: 'Safety, Survival & Medical Support',
    kicker: 'POOL SURVIVAL DRILL & CADET HEALTH SUPPORT',
    description:
      'Dedicated swimming pool supporting Personal Survival Techniques (liferaft boarding and water survival drills), alongside on-campus medical care and first-aid support.',
    verificationNote: '[PMA confirmation required: Medical centre hours, referral hospital details, and staffing.]',
    image: PMA_MEDIA.waterSurvivalPool,
    imageAlt: 'Pool water-survival and inflatable liferaft drill at Pakistan Marine Academy',
    icon: 'pool',
  },
  {
    id: 'infrastructure',
    title: 'Training Infrastructure & Gate',
    kicker: 'SEAMEN TRAINING WING (STW) · SHORE-BASED',
    description:
      'Co-located shore-based infrastructure serving pre-sea cadet programs, the Seamen Training Wing (GP-III and post-sea courses), safety drill spaces, and parade grounds. Pakistan Marine Academy does not own a training ship.',
    verificationNote: 'Confirm current safety/firefighting drill facility details with STW.',
    image: PMA_MEDIA.mainGateHero,
    imageAlt: 'Pakistan Marine Academy main gate and anchor monument',
    icon: 'foundation',
  },
];

/* ============================================================================
 * 12. SHIPBOARD TRAINING PARTNERSHIPS
 * ============================================================================ */
export const SHIPBOARD_PARTNERS = [
  {
    id: 'pnsc',
    kicker: 'NATIONAL CARRIER · VERIFIED IN PUBLIC RECORDS',
    title: 'Pakistan National Shipping Corporation (PNSC)',
    desc: 'PNSC engages PMA deck and engine cadets for shipboard training placements and runs cadet internship initiatives to help bridge the gap before vessel deployment. PMA does not own these vessels.',
    category: 'shipboard' as const,
  },
  {
    id: 'kpt',
    kicker: 'PORT AUTHORITY · WORKSHOP APPRENTICESHIP',
    title: 'Karachi Port Trust (KPT)',
    desc: 'Historically associated with practical industrial/workshop apprenticeship pathways and port training exposure relevant to marine engineering and maritime operations. Confirm exact current arrangement with PMA.',
    category: 'port' as const,
  },
  {
    id: 'pnco-placeholder',
    kicker: 'OWNER-SUPPLIED TERM · CONFIRMATION REQUIRED',
    title: 'PNCO Arrangement (Pending Verification)',
    desc: '[PMA confirmation required: Please verify the exact full name, acronym ("PNCO" vs. "PNSC"), institutional identity, and formal training relationship with PMA and KPT before publishing as fact.]',
    category: 'port' as const,
  },
];

/* ============================================================================
 * 13. SEARCH INDEX & PAGE TITLES
 * ============================================================================ */
export interface SearchEntry {
  title: string;
  section: string;
  description: string;
  to: AppDestination;
  sectionId?: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  { title: 'Home', section: 'Academy', description: 'Pakistan Marine Academy, Karachi overview.', to: '/' },
  { title: 'Academy Overview', section: 'About', description: 'Mission, history, affiliation, cadet houses, and overview.', to: '/about' },
  { title: 'History & Heritage', section: 'About', description: '1962 founding, Karachi relocation, and institutional milestones.', to: '/about/leadership', sectionId: 'history' },
  { title: 'Leadership & Administration', section: 'About', description: 'Commandant, governance under Ministry of Maritime Affairs, and houses.', to: '/about/leadership', sectionId: 'leadership' },
  { title: 'Campus & Location + Map', section: 'About', description: '136-acre campus at Hawksbay Road, Mauripur, Karachi with embedded map.', to: '/waterfront' },
  { title: 'Alumni, Parents & Visitors', section: 'About', description: 'Campus visit verification note and visitor contact details.', to: '/about/alumni-visitors' },
  { title: 'News & Announcements', section: 'About', description: 'Editable academy announcements and intake status slots.', to: '/about/newsroom' },
  { title: 'Admissions Overview', section: 'Admissions', description: '5-stage & 8-step process, eligibility checker, NTS centres, PET & interview, and prospectus.', to: '/admissions' },
  { title: 'Eligibility Checker', section: 'Admissions', description: 'Interactive preliminary eligibility checker for Cadet and GP-III pathways.', to: '/admissions', sectionId: 'eligibility-checker' },
  { title: 'NTS Exam & 10 Test Centres', section: 'Admissions', description: 'National Testing Service entrance exam and editable examination cities.', to: '/admissions', sectionId: 'nts-exam' },
  { title: 'PET & Interview', section: 'Admissions', description: '1.6 km run, push-ups, sit-ups, chin-ups, and interview guidance.', to: '/admissions', sectionId: 'pet' },
  { title: 'Prospectus & Admission Ad', section: 'Admissions', description: 'Official admission prospectus PDF and 65th Batch poster reference.', to: '/admissions', sectionId: 'prospectus' },
  { title: '8-Step Admission Checklist', section: 'Admissions', description: 'Interactive 8-step readiness checklist including PET & interview.', to: '/admissions/steps' },
  { title: 'Enquiry Form & Portal Status', section: 'Admissions', description: 'Submit an enquiry directly to Admissions or check official portal status.', to: '/admissions/apply' },
  { title: 'Academic Information', section: 'Academics', description: 'Departments, training progression, and NED University affiliation.', to: '/academics' },
  { title: 'Programs & Course Guide', section: 'Academics', description: 'Nautical Science, Marine Engineering, GP-III, Post-Sea, and short courses.', to: '/academics/programs' },
  { title: 'Cadet Life & Daily Schedule', section: 'Cadet Life', description: 'Interactive illustrative daily routine and residential cadet life.', to: '/regimental-life', sectionId: 'life-at-pma' },
  { title: 'Cadet Houses', section: 'Cadet Life', description: 'Jinnah, Iqbal, Qasim, Tippu, Jauhar, and Liaqat Houses.', to: '/regimental-life', sectionId: 'cadet-houses' },
  { title: 'Cadet Rewards & Leadership', section: 'Cadet Life', description: 'Editable cadet appointments, leadership, awards, and drill trophy.', to: '/regimental-life/honor-board' },
  { title: 'Athletics & Sports', section: 'Cadet Life', description: 'Physical fitness, sportsmanship, basketball, and athletics facilities.', to: '/athletics' },
  { title: 'Training Overview', section: 'Training', description: 'Pre-sea, practical seamanship, safety & survival, and post-sea training.', to: '/sea-year' },
  { title: 'Merchant Navy Career Progression', section: 'Training', description: 'Nautical Deck and Marine Engineering 5-rank STCW career progressions.', to: '/sea-year', sectionId: 'career-progression' },
  { title: 'Shipboard Training & Apprenticeship', section: 'Training', description: 'PNSC, KPT, placement drive interviews, and PNCO verification placeholder.', to: '/sea-year/vessels' },
  { title: 'Facilities Directory', section: 'Facilities', description: 'Accommodation, bridge & engine simulators, classrooms, sports, water survival pool.', to: '/facilities' },
  { title: 'Media Centre & Albums', section: 'Media', description: 'Verified PMA photo albums across ceremonies, training, sports, and official events.', to: '/media' },
  { title: 'Downloads Center', section: 'Downloads', description: 'Admission advertisements, prospectus, forms, merit lists, curricula, and notices.', to: '/downloads' },
  { title: 'Admin CMS', section: 'Administration', description: 'Database-backed content management interface for authorized staff.', to: '/admin' },
];

export const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'Pakistan Marine Academy (PMA), Karachi',
  '/about': 'About PMA | Pakistan Marine Academy, Karachi',
  '/about/leadership': 'Leadership, History & Heritage | Pakistan Marine Academy, Karachi',
  '/about/newsroom': 'News & Announcements | Pakistan Marine Academy, Karachi',
  '/about/alumni-visitors': 'Alumni, Parents & Visitors | Pakistan Marine Academy, Karachi',
  '/admissions': 'Admissions | Pakistan Marine Academy, Karachi',
  '/admissions/steps': '8 Steps to Admission | Pakistan Marine Academy, Karachi',
  '/admissions/apply': 'Enquiry & Portal Status | Pakistan Marine Academy, Karachi',
  '/academics': 'Academic Information | Pakistan Marine Academy, Karachi',
  '/academics/programs': 'Programs & Course Guide | Pakistan Marine Academy, Karachi',
  '/regimental-life': 'Cadet Life | Pakistan Marine Academy, Karachi',
  '/regimental-life/honor-board': 'Cadet Rewards & Leadership | Pakistan Marine Academy, Karachi',
  '/athletics': 'Athletics & Sports | Pakistan Marine Academy, Karachi',
  '/athletics/mariners-sports': 'Sports & Physical Readiness | Pakistan Marine Academy, Karachi',
  '/sea-year': 'Training & Career Progression | Pakistan Marine Academy, Karachi',
  '/sea-year/vessels': 'Shipboard Training & Apprenticeship | Pakistan Marine Academy, Karachi',
  '/waterfront': 'Campus & Location | Pakistan Marine Academy, Karachi',
  '/waterfront/fleet': 'Simulators & Training Labs | Pakistan Marine Academy, Karachi',
  '/facilities': 'Facilities | Pakistan Marine Academy, Karachi',
  '/media': 'Media Centre | Pakistan Marine Academy, Karachi',
  '/downloads': 'Downloads | Pakistan Marine Academy, Karachi',
  '/admin': 'Admin CMS | Pakistan Marine Academy, Karachi',
};

/**
 * ============================================================================
 * PAKISTAN MARINE ACADEMY (PMA), KARACHI — CENTRALIZED DATA & DEFAULTS
 * ============================================================================
 * Live editable records are stored in Cloud Firestore and managed via /admin.
 * This file supplies strongly-typed structures, static route metadata, and
 * clean initial defaults used until an administrator saves live updates.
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
  cycleName: string;
  cadetBatchLabel: string;
  gp3BatchLabel: string;
  applicationStatus: ApplicationStatus;
  applicationUrl: string;
  ageCutoffDate: string;
  ntsCentres: string[];
  petStandards: PetStandardItem[];
  eligibilityRules: EligibilityRuleConfig;
  prospectus: ProspectusMeta;
}

/** Project-owner-confirmed 10 NTS examination cities (initial editable list) */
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
  year: '2026',
  description:
    'Official Pakistan Marine Academy prospectus detailing programs, academic standards, selection stages, and joining guidance.',
  fileSize: '',
  pdfUrl: '',
  storagePath: '',
  available: false,
};

export const DEFAULT_ADMISSION_CYCLE: AdmissionCycleData = {
  cycleName: '2026 Admission Cycle',
  cadetBatchLabel: 'Cadet Program (65th Batch)',
  gp3BatchLabel: 'GP-III Seaman (43rd Batch)',
  applicationStatus: 'OPEN',
  applicationUrl: '',
  ageCutoffDate: '2026-12-31',
  ntsCentres: DEFAULT_NTS_CENTRES,
  petStandards: DEFAULT_PET_STANDARDS,
  eligibilityRules: DEFAULT_ELIGIBILITY_RULES,
  prospectus: DEFAULT_PROSPECTUS,
};

/* ============================================================================
 * 3. HOMEPAGE HERO VIDEO
 * ============================================================================ */
export const HERO_VIDEO = {
  url: 'https://youtu.be/WnIF23Oi9vE?si=PhKdo8iGXOvLRr1Z',
  youtubeId: 'WnIF23Oi9vE',
  embedUrl:
    'https://www.youtube-nocookie.com/embed/WnIF23Oi9vE?autoplay=1&mute=1&loop=1&playlist=WnIF23Oi9vE&controls=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1',
  playerEmbedUrl:
    'https://www.youtube-nocookie.com/embed/WnIF23Oi9vE?autoplay=1&rel=0&modestbranding=1&playsinline=1',
  note: 'Owner-supplied YouTube video reference. Verify playback rights and embedding permission prior to public release.',
} as const;

/* ============================================================================
 * 4. ILLUSTRATIVE MEDIA ASSETS (NOT OFFICIAL PMA PHOTOGRAPHS)
 * ============================================================================ */
export const ILLUSTRATIVE_ASSETS = {
  campus: '/src/assets/images/maritime_campus_generic_1798586798142.jpg',
  bridgeSim: '/src/assets/images/bridge_simulator_generic_1798586798200.jpg',
  engineWorkshop: '/src/assets/images/engine_workshop_generic_1798586798978.jpg',
  vesselSea: '/src/assets/images/merchant_vessel_sea_1798586798113.jpg',
  paradeGround: '/src/assets/images/maritime_parade_ground_1798586799641.jpg',
  libraryHall: '/src/assets/images/maritime_library_athletics_1798586799617.jpg',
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
    | 'Illustrative generic maritime image — awaiting authorized PMA photo'
    | 'Placeholder — awaiting licensed PMA asset'
    | 'Active licensed asset';
}

export const ASSET_INVENTORY: Record<string, MediaSlot> = {
  heroCampus: {
    id: 'heroCampus',
    src: ILLUSTRATIVE_ASSETS.campus,
    alt: 'Illustrative coastal maritime academy campus at golden hour',
    slotLabel: 'Hero Fallback Image',
    purpose: 'Homepage hero fallback when YouTube video is paused or switched to still view',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  aboutCampus: {
    id: 'aboutCampus',
    src: ILLUSTRATIVE_ASSETS.campus,
    alt: 'Illustrative coastal maritime academic block exterior',
    slotLabel: 'Campus Academic Block',
    purpose: 'Homepage About section and About PMA main hero image',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  bridgeSimulator: {
    id: 'bridgeSimulator',
    src: ILLUSTRATIVE_ASSETS.bridgeSim,
    alt: 'Illustrative ship bridge simulator with curved horizon screen and radar consoles',
    slotLabel: 'Bridge & Navigation Simulator',
    purpose: 'Academics overview hero and Facilities simulator showcase',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  engineWorkshop: {
    id: 'engineWorkshop',
    src: ILLUSTRATIVE_ASSETS.engineWorkshop,
    alt: 'Illustrative marine engineering diesel propulsion workshop',
    slotLabel: 'Marine Engineering Workshop',
    purpose: 'Facilities engineering workshops and Marine Engineering showcase',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  graduationCadets: {
    id: 'graduationCadets',
    src: ILLUSTRATIVE_ASSETS.paradeGround,
    alt: 'Illustrative ceremonial coastal parade ground and flagpole plaza at dawn',
    slotLabel: 'Admissions & Ceremonial Ground',
    purpose: 'Admissions overview hero image and showcase carousel slide',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  athleticsField: {
    id: 'athleticsField',
    src: ILLUSTRATIVE_ASSETS.paradeGround,
    alt: 'Illustrative coastal parade and physical readiness grounds',
    slotLabel: 'Physical Training & Grounds',
    purpose: 'Athletics overview hero and homepage showcase carousel',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  cadetFormation: {
    id: 'cadetFormation',
    src: ILLUSTRATIVE_ASSETS.paradeGround,
    alt: 'Illustrative maritime ceremonial parade square representing cadet life and drill',
    slotLabel: 'Cadet Life & Drill',
    purpose: 'Homepage Cadet Life preview, Cadet Life page, and Cadet Awards page',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  shipboardTraining: {
    id: 'shipboardTraining',
    src: ILLUSTRATIVE_ASSETS.vesselSea,
    alt: 'Illustrative merchant cargo vessel sailing on open ocean at sunrise',
    slotLabel: 'Shipboard Training & Apprenticeship',
    purpose: 'Homepage Training preview, Shipboard Training & Apprenticeship pages',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  heritageBuilding: {
    id: 'heritageBuilding',
    src: ILLUSTRATIVE_ASSETS.campus,
    alt: 'Illustrative maritime academy main building representing institutional heritage',
    slotLabel: 'Leadership & Heritage',
    purpose: 'Leadership & History page feature card',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  campusLocation: {
    id: 'campusLocation',
    src: ILLUSTRATIVE_ASSETS.campus,
    alt: 'Illustrative coastal academy grounds representing Karachi campus location',
    slotLabel: 'Campus & Location',
    purpose: 'Campus & Location and Facilities hero images',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  libraryResources: {
    id: 'libraryResources',
    src: ILLUSTRATIVE_ASSETS.libraryHall,
    alt: 'Illustrative university maritime library and study hall with coastal windows',
    slotLabel: 'Academic Library',
    purpose: 'Programs & Course Catalog library section and Facilities library card',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  alumniVisitorsHero: {
    id: 'alumniVisitorsHero',
    src: ILLUSTRATIVE_ASSETS.libraryHall,
    alt: 'Illustrative academy study and reception hall for visitors and alumni',
    slotLabel: 'Alumni & Visitors',
    purpose: 'Alumni, Parents & Visitor Guide hero image',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  sportsHighlight: {
    id: 'sportsHighlight',
    src: ILLUSTRATIVE_ASSETS.engineWorkshop,
    alt: 'Illustrative maritime technical training and readiness showcase',
    slotLabel: 'Training & Readiness',
    purpose: 'Sports highlight hero and homepage showcase carousel',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Illustrative only — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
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
} as const;

/* ============================================================================
 * 5. NAVIGATION MENU — 8 MAIN NAVIGATION TABS & DROPDOWNS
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
      { label: 'Eligibility Criteria', to: '/admissions', sectionId: 'eligibility' },
      { label: 'Eligibility Checker', to: '/admissions', sectionId: 'eligibility-checker' },
      { label: 'NTS Exam & Test Centres', to: '/admissions', sectionId: 'nts-exam' },
      { label: 'Medical Examination', to: '/admissions', sectionId: 'medical' },
      { label: 'PET Standards', to: '/admissions', sectionId: 'pet' },
      { label: 'Interview', to: '/admissions', sectionId: 'interview' },
      { label: 'Merit Lists & Joining', to: '/admissions', sectionId: 'merit-list' },
      { label: 'Prospectus Download', to: '/admissions', sectionId: 'prospectus' },
      { label: '8-Step Checklist', to: '/admissions/steps' },
      { label: 'Admissions Contact', to: '/admissions/apply' },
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
      { label: 'Life at PMA', to: '/regimental-life', sectionId: 'life-at-pma' },
      { label: 'Daily Schedule (Illustrative)', to: '/regimental-life', sectionId: 'daily-schedule' },
      { label: 'Cadet Houses', to: '/regimental-life', sectionId: 'cadet-houses' },
      { label: 'Cadet Leadership & Recognition', to: '/regimental-life/honor-board' },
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
      { label: 'Engineering Workshops & Simulators', to: '/facilities', sectionId: 'engine-workshops' },
      { label: 'Laboratories', to: '/facilities', sectionId: 'laboratories' },
      { label: 'Library & Computer Facilities', to: '/facilities', sectionId: 'library' },
      { label: 'Sports & Recreation', to: '/facilities', sectionId: 'sports' },
      { label: 'Medical Centre', to: '/facilities', sectionId: 'medical' },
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
      { label: 'Cadet Batches', to: '/media', sectionId: 'cadet-batches' },
      { label: 'Passing-Out Ceremonies', to: '/media', sectionId: 'passing-out' },
      { label: 'Life at PMA', to: '/media', sectionId: 'life-at-pma' },
      { label: 'Cadet Houses', to: '/media', sectionId: 'cadet-houses' },
      { label: 'Training & Academics', to: '/media', sectionId: 'training-academics' },
      { label: 'Shipboard Training', to: '/media', sectionId: 'shipboard-training' },
      { label: 'Sports & Athletics', to: '/media', sectionId: 'sports-athletics' },
      { label: 'Official Events', to: '/media', sectionId: 'official-events' },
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
 * 6. CADET HOUSES & EDITABLE DAILY SCHEDULE
 * ============================================================================ */
export interface CadetHouse {
  name: string;
  status: string;
  note: string;
}

export const CADET_HOUSES: CadetHouse[] = [
  {
    name: 'Jinnah',
    status: 'Editable House Entry',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Iqbal',
    status: 'Editable House Entry',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Qasim',
    status: 'Editable House Entry',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Tippu',
    status: 'Editable House Entry',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Jauhar',
    status: 'Editable House Entry',
    note: 'House history, colour, motto, and achievements pending PMA confirmation.',
  },
  {
    name: 'Liaqat',
    status: 'Editable House Entry',
    note: 'Additional house name supplied by project owner; confirm official list and spelling with PMA.',
  },
];

export interface DailyScheduleItem {
  id: string;
  time: string;
  title: string;
  description: string;
}

export const DAILY_SCHEDULE_DEFAULT: DailyScheduleItem[] = [
  {
    id: 'slot-1',
    time: '05:30 (Illustrative)',
    title: 'Morning Muster & Physical Training',
    description:
      'Illustrative morning conditioning and drill session. Replace with official PMA timetable once supplied.',
  },
  {
    id: 'slot-2',
    time: '07:00 (Illustrative)',
    title: 'Breakfast & Morning Inspection',
    description:
      'Illustrative breakfast and house inspection period prior to academic parade.',
  },
  {
    id: 'slot-3',
    time: '08:00 (Illustrative)',
    title: 'Academic Classes & Simulator Sessions',
    description:
      'Lectures in Nautical Science or Marine Engineering alongside bridge, GMDSS, and engineering simulator instruction.',
  },
  {
    id: 'slot-4',
    time: '13:00 (Illustrative)',
    title: 'Midday Break & Mess',
    description: 'Illustrative lunch and prayer break between academic and practical periods.',
  },
  {
    id: 'slot-5',
    time: '14:15 (Illustrative)',
    title: 'Workshops, Laboratories & Seamanship',
    description:
      'Hands-on workshop practice, lab coursework, and practical seamanship sessions.',
  },
  {
    id: 'slot-6',
    time: '16:30 (Illustrative)',
    title: 'Sports & Athletics Period',
    description:
      'Physical fitness, inter-house sports, and outdoor recreational training.',
  },
  {
    id: 'slot-7',
    time: '19:30 (Illustrative)',
    title: 'Dinner & Evening Study Period',
    description:
      'Illustrative dinner followed by supervised evening study and preparation.',
  },
];

/* Keep legacy DAILY_SCHEDULE alias for compatibility */
export const DAILY_SCHEDULE = DAILY_SCHEDULE_DEFAULT.map((s) => ({
  time: s.time,
  task: `${s.title} — ${s.description}`,
}));

/* ============================================================================
 * 7. MERCHANT NAVY CAREER PROGRESSION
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

/* ============================================================================
 * 8. ACADEMIC PROGRAMS & DEPARTMENTS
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
    desc: 'Full Mission Bridge Simulator, Engine Plant Simulator, and GMDSS Simulator supporting STCW practical competencies.',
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
    desc: 'Structured hands-on exercises inside campus engine plants, workshops, Full Mission Bridge, and GMDSS simulators aligned with STCW standards.',
  },
  {
    year: 'Phase 3 · Post-Academy Sea / Workshop Training',
    desc: 'Graduates progress toward mandatory sea-time or workshop apprenticeship arrangements with national carriers/port authorities as regulated for statutory certification. [Verify current placement pathways with PMA.]',
  },
];

/* ============================================================================
 * 9. ADMISSIONS — 8-STEP BLOCK (PET DELIBERATELY EXCLUDED)
 * ============================================================================ */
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
    title: 'Submit Application',
    overviewDesc:
      'Complete and submit the official application for Cadet Nautical Science or Cadet Marine Engineering when intake opens.',
    checklistDesc: 'Apply via the official intake channel announced by PMA.',
  },
  {
    number: 2,
    title: 'Review Eligibility & Documents',
    overviewDesc:
      'Verify academic credentials, age limit, domicile/citizenship requirements, and fee submission instructions in the current circular.',
    checklistDesc: 'Confirm official intake eligibility, documents, and prescribed fee.',
  },
  {
    number: 3,
    title: 'NTS Entrance Examination Registration',
    overviewDesc:
      'Complete registration for the National Testing Service (NTS) entrance examination for Cadet Nautical Science or Marine Engineering.',
    checklistDesc: 'Confirm registration details through NTS (nts.org.pk).',
  },
  {
    number: 4,
    title: 'Admit / Roll-Number Slip',
    overviewDesc:
      'Generally issued approximately 1.5 to 2 weeks before the examination (approximate timeline; official NTS schedule always governs).',
    checklistDesc: 'Download/print roll-number slip before the exam date.',
  },
  {
    number: 5,
    title: 'Appear at Assigned NTS Test Centre',
    overviewDesc:
      'Sit the entrance examination at your designated NTS test centre as printed on the roll-number slip.',
    checklistDesc: 'Report to assigned NTS centre with slip & required identification.',
  },
  {
    number: 6,
    title: 'Medical Fitness Examination',
    overviewDesc:
      'Candidates who pass the entrance examination undergo the required medical fitness examination per PMA and STCW standards.',
    checklistDesc: 'Complete medical fitness evaluation at designated authority.',
  },
  {
    number: 7,
    title: 'Final Merit / Selected List',
    overviewDesc:
      'Following completion of required examination, medical, and selection stages, PMA publishes the final merit list of selected candidates.',
    checklistDesc: 'Check official PMA announcements for final selected-candidates list.',
  },
  {
    number: 8,
    title: 'Joining & Reporting Instructions',
    overviewDesc:
      'Selected candidates report and join Pakistan Marine Academy according to PMA’s official call letter and joining instructions.',
    checklistDesc: 'Follow official reporting dates & documentation checklist.',
  },
];

export const PET_INTERVIEW_STAGE = {
  heading: 'Physical Efficiency Test (PET) & Interview',
  appliesTo: 'Cadet Nautical Science & Cadet Marine Engineering Only',
  summary:
    'Candidates who pass the required medical fitness examination proceed to the Physical Efficiency Test (PET) and personal interview. PET and interview are usually scheduled at the same selection centre and often on the same date; in some cases, the interview may take place the following day after PET.',
  priorityNotice:
    'The official call letter and schedule issued by Pakistan Marine Academy always take priority.',
  items: [
    'Triggered after qualifying the NTS entrance examination and passing the required medical examination.',
    'PET and interview are usually conducted at the same selection centre.',
    'Interview is often held on the same date as PET, or on the following day in some cases.',
    'Exact reporting time, venue, and required kit must be confirmed from the official call letter.',
  ],
};

export const GP_III_ADMISSIONS_NOTICE = {
  heading: 'GP-III Admissions (Separate Procedure)',
  summary:
    'The Cadet Nautical Science and Cadet Marine Engineering NTS entrance process described above does NOT automatically apply to the General Purpose-III (GP-III) program.',
  status:
    '[PMA confirmation required: Current official GP-III admission procedure, intake dates, required forms, age limits, and fee structure.]',
};

/* ============================================================================
 * 10. NEWS, NOTICES & CATEGORIZED DOWNLOADS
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
    id: 'official-intake-placeholder',
    date: 'Active Cycle',
    title: 'Cadet Admissions Notice (Nautical Science & Marine Engineering)',
    summary:
      'Editable slot for the latest official PMA Cadet Batch intake advertisement, schedule, and NTS registration details.',
    fullText:
      'Replace this notice with the verified official Pakistan Marine Academy admission circular once released for the active batch.',
    audienceLabel: 'Admissions Update',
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
    date: 'Verification Pending',
    title: 'Passing-Out Parades & Academy Announcements',
    summary:
      'Editable slot for verified press releases, passing-out parade announcements, and Ministry of Maritime Affairs notices.',
    fullText:
      'Publish verified announcements, official ceremony dates, and academy news released by Pakistan Marine Academy or the Federal Ministry of Maritime Affairs here.',
    audienceLabel: 'Academy Notice',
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
    title: 'Cadet Batch Admission Advertisement (Nautical Science & Marine Engineering)',
    category: 'Admission Advertisements',
    status: 'Awaiting Official PDF',
    href: '',
    description: 'Attach the verified current-batch intake advertisement PDF or official announcement link.',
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

/* ============================================================================
 * 11. MEDIA CENTRE — ALBUM CATEGORIES & DEFAULT ALBUMS (NO INVENTED BATCH MEDIA)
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
  storagePath?: string;
  youtubeId?: string;
  dateLabel: string;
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
    id: '65th-cadet-batch',
    title: '65th Cadet Batch',
    category: 'Cadet Batches',
    description: 'Album reserved for official photography and videos of the 65th Cadet Batch.',
    batchId: '65th Cadet Batch',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.paradeGround,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 1,
  },
  {
    id: '64th-cadet-batch',
    title: '64th Cadet Batch',
    category: 'Cadet Batches',
    description: 'Album reserved for official photography and videos of the 64th Cadet Batch.',
    batchId: '64th Cadet Batch',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.campus,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 2,
  },
  {
    id: '63rd-cadet-batch',
    title: '63rd Cadet Batch',
    category: 'Cadet Batches',
    description: 'Album reserved for official photography and videos of the 63rd Cadet Batch.',
    batchId: '63rd Cadet Batch',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.paradeGround,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 3,
  },
  {
    id: 'passing-out-ceremonies',
    title: 'Passing-Out Ceremonies',
    category: 'Passing-Out Ceremonies',
    description: 'Authorized passing-out parade and ceremonial commissioning highlights at PMA Karachi.',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.paradeGround,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 4,
  },
  {
    id: 'life-at-pma',
    title: 'Life at PMA',
    category: 'Life at PMA',
    description: 'Daily residential life, discipline, classrooms, and campus camaraderie.',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.libraryHall,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 5,
  },
  {
    id: 'cadet-houses-album',
    title: 'Cadet Houses',
    category: 'Cadet Houses',
    description: 'Photography and video slots for Jinnah, Iqbal, Qasim, Tippu, Jauhar, and Liaqat Houses.',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.campus,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 6,
  },
  {
    id: 'training-and-academics',
    title: 'Training & Academics',
    category: 'Training & Academics',
    description: 'Navigation simulators, engineering workshops, labs, and STCW classroom training.',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.bridgeSim,
    isIllustrative: true,
    published: true,
    photoCount: 1,
    videoCount: 0,
    sortOrder: 7,
  },
  {
    id: 'shipboard-training-album',
    title: 'Shipboard Training',
    category: 'Shipboard Training',
    description: 'Illustrative and future authorized media for sea service and apprenticeship training.',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.vesselSea,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 8,
  },
  {
    id: 'sports-and-athletics',
    title: 'Sports & Athletics',
    category: 'Sports & Athletics',
    description: 'Physical readiness training, grounds, and inter-house athletics coverage.',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.paradeGround,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 0,
    sortOrder: 9,
  },
  {
    id: 'official-events',
    title: 'Official Events',
    category: 'Official Events',
    description: 'Official visits, seminars, and Ministry of Maritime Affairs events.',
    eventDate: '',
    coverUrl: ILLUSTRATIVE_ASSETS.libraryHall,
    isIllustrative: true,
    published: true,
    photoCount: 0,
    videoCount: 1,
    sortOrder: 10,
  },
];

export const DEFAULT_ALBUM_ITEMS: Record<string, MediaGalleryItem[]> = {
  'training-and-academics': [
    {
      id: 'sample-bridge-sim',
      type: 'photo',
      title: 'Bridge Simulator Reference Visual',
      caption:
        'Illustrative generic maritime image showing a bridge simulator layout. Replace with authorized PMA simulator photography via Admin.',
      alt: 'Illustrative ship bridge simulator training environment',
      url: ILLUSTRATIVE_ASSETS.bridgeSim,
      dateLabel: '',
      isIllustrative: true,
      sortOrder: 1,
    },
  ],
  'official-events': [
    {
      id: 'owner-hero-video',
      type: 'video',
      title: 'Owner-Supplied YouTube Video',
      caption:
        'Reference video supplied by the project owner (ID: WnIF23Oi9vE). Add official event videos via Admin.',
      alt: 'Owner-supplied YouTube video preview thumbnail',
      url: ILLUSTRATIVE_ASSETS.campus,
      youtubeId: HERO_VIDEO.youtubeId,
      dateLabel: '',
      isIllustrative: true,
      sortOrder: 1,
    },
  ],
};

/* ============================================================================
 * 12. FACILITIES SECTIONS (SHORE-BASED — NO SHIP FLEET OWNERSHIP)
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
    image: ILLUSTRATIVE_ASSETS.campus,
    imageAlt: 'Illustrative coastal maritime academy campus buildings',
    icon: 'apartment',
  },
  {
    id: 'bridge-sim',
    title: 'Bridge & Navigation Simulators',
    kicker: 'DECK OFFICER TRAINING INFRASTRUCTURE',
    description:
      'Shore-based navigation simulation suites supporting shiphandling, radar/ARPA watchkeeping, bridge resource management, and GMDSS communications aligned with STCW competency requirements.',
    verificationNote: 'Confirm current simulator software versions, number of stations, and equipment specs with PMA.',
    image: ILLUSTRATIVE_ASSETS.bridgeSim,
    imageAlt: 'Illustrative ship bridge simulator training suite',
    icon: 'explore',
  },
  {
    id: 'engine-workshops',
    title: 'Engineering Workshops & Simulators',
    kicker: 'MARINE PROPULSION & WORKSHOP PRACTICE',
    description:
      'Campus engineering plants, machine workshops, and Engine Plant Simulator facilities enabling practical instruction in propulsion machinery, thermodynamics, electrical systems, and maintenance.',
    verificationNote: 'Confirm current machinery models and workshop inventory with PMA.',
    image: ILLUSTRATIVE_ASSETS.engineWorkshop,
    imageAlt: 'Illustrative marine engineering diesel workshop',
    icon: 'precision_manufacturing',
  },
  {
    id: 'laboratories',
    title: 'Laboratories',
    kicker: 'APPLIED SCIENCE & TECHNICAL LABS',
    description:
      'Instructional laboratories supporting applied physics, electrical/electronics fundamentals, seamanship, and technical coursework affiliated with NED University of Engineering & Technology.',
    verificationNote: '[PMA confirmation required: Official list of active academic laboratories and capacities.]',
    image: ILLUSTRATIVE_ASSETS.engineWorkshop,
    imageAlt: 'Illustrative maritime engineering laboratory environment',
    icon: 'science',
  },
  {
    id: 'library',
    title: 'Library & Computer Facilities',
    kicker: 'LEARNING & DIGITAL RESOURCES',
    description:
      'Academic library and computing resources supporting deck and engineering study, IMO/STCW reference material, and maritime examination preparation.',
    verificationNote: '[PMA confirmation required: Current collection size, reading hours, and digital journal access.]',
    image: ILLUSTRATIVE_ASSETS.libraryHall,
    imageAlt: 'Illustrative maritime library and study hall',
    icon: 'local_library',
  },
  {
    id: 'sports',
    title: 'Sports & Recreation',
    kicker: 'PHYSICAL FITNESS & INTER-HOUSE ACTIVITIES',
    description:
      'Outdoor parade and athletic grounds supporting daily physical conditioning, drill, and inter-house sports activities. Specific active courts, swimming facilities, and tournament schedules require confirmation.',
    verificationNote: '[PMA confirmation required: Current list of active sports facilities and swimming/aquatics pool status.]',
    image: ILLUSTRATIVE_ASSETS.paradeGround,
    imageAlt: 'Illustrative coastal academy parade and sports grounds',
    icon: 'directions_run',
  },
  {
    id: 'medical',
    title: 'Medical Centre',
    kicker: 'ON-CAMPUS CADET HEALTH SUPPORT',
    description:
      'Placeholder section for on-campus medical care, first-aid support, and routine cadet health services at PMA Karachi.',
    verificationNote: '[PMA confirmation required: Operating hours, emergency referral hospital details, and staffing.]',
    image: ILLUSTRATIVE_ASSETS.campus,
    imageAlt: 'Illustrative coastal maritime academy facility',
    icon: 'medical_services',
  },
  {
    id: 'infrastructure',
    title: 'Training Infrastructure',
    kicker: 'SEAMEN TRAINING WING (STW) · SHORE-BASED',
    description:
      'Co-located shore-based infrastructure serving pre-sea cadet programs, the Seamen Training Wing (GP-III and post-sea courses), safety drill spaces, and parade grounds. Pakistan Marine Academy does not own a training ship.',
    verificationNote: 'Confirm current safety/firefighting drill facility details with STW.',
    image: ILLUSTRATIVE_ASSETS.paradeGround,
    imageAlt: 'Illustrative coastal academy training plaza',
    icon: 'foundation',
  },
];

/* ============================================================================
 * 13. SHIPBOARD TRAINING PARTNERSHIPS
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
 * 14. SEARCH INDEX & PAGE TITLES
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
  { title: 'Admissions Overview', section: 'Admissions', description: 'Eligibility, interactive eligibility checker, NTS centres, PET standards, interview, and prospectus.', to: '/admissions' },
  { title: 'Eligibility Checker', section: 'Admissions', description: 'Interactive preliminary eligibility checker for Cadet and GP-III pathways.', to: '/admissions', sectionId: 'eligibility-checker' },
  { title: 'NTS Exam & 10 Test Centres', section: 'Admissions', description: 'National Testing Service entrance exam and editable examination cities.', to: '/admissions', sectionId: 'nts-exam' },
  { title: 'PET Standards', section: 'Admissions', description: '1.6 km run, push-ups, sit-ups, and chin-ups requirements.', to: '/admissions', sectionId: 'pet' },
  { title: 'Prospectus Download', section: 'Admissions', description: 'Official admission prospectus PDF download section.', to: '/admissions', sectionId: 'prospectus' },
  { title: '8-Step Admission Checklist', section: 'Admissions', description: 'Interactive 8-step readiness checklist (PET explained separately).', to: '/admissions/steps' },
  { title: 'Admissions Contact & Inquiry', section: 'Admissions', description: 'Applicant pathway selector and official portal links.', to: '/admissions/apply' },
  { title: 'Academic Information', section: 'Academics', description: 'Departments, training progression, and NED University affiliation.', to: '/academics' },
  { title: 'Programs & Course Guide', section: 'Academics', description: 'Nautical Science, Marine Engineering, GP-III, Post-Sea, and short courses.', to: '/academics/programs' },
  { title: 'Life at PMA & Daily Schedule', section: 'Cadet Life', description: 'Interactive illustrative daily routine and residential cadet life.', to: '/regimental-life', sectionId: 'life-at-pma' },
  { title: 'Cadet Houses', section: 'Cadet Life', description: 'Jinnah, Iqbal, Qasim, Tippu, Jauhar, and Liaqat Houses.', to: '/regimental-life', sectionId: 'cadet-houses' },
  { title: 'Cadet Leadership & Recognition', section: 'Cadet Life', description: 'Editable cadet appointments, leadership, awards, and achievements.', to: '/regimental-life/honor-board' },
  { title: 'Athletics & Sports', section: 'Cadet Life', description: 'Physical fitness, sportsmanship, and athletics facilities.', to: '/athletics' },
  { title: 'Training Overview', section: 'Training', description: 'Pre-sea, practical seamanship, safety & survival, and post-sea training.', to: '/sea-year' },
  { title: 'Merchant Navy Career Progression', section: 'Training', description: 'Nautical Deck 5-rank progression and Marine Engineering verified-source placeholder.', to: '/sea-year', sectionId: 'career-progression' },
  { title: 'Shipboard Training & Apprenticeship', section: 'Training', description: 'PNSC, KPT, and PNCO verification placeholder (PMA owns no training ship).', to: '/sea-year/vessels' },
  { title: 'Facilities Directory', section: 'Facilities', description: 'Accommodation, bridge/engine simulators, labs, library, sports, medical centre.', to: '/facilities' },
  { title: 'Media Centre & Albums', section: 'Media', description: 'Batch and category photo/video albums with lightbox and video player.', to: '/media' },
  { title: 'Downloads Center', section: 'Downloads', description: 'Admission advertisements, prospectus, forms, merit lists, curricula, and notices.', to: '/downloads' },
  { title: 'Admin CMS', section: 'Administration', description: 'Protected content management interface for authorized administrators.', to: '/admin' },
];

export const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'Pakistan Marine Academy (PMA), Karachi',
  '/about': 'About PMA | Pakistan Marine Academy, Karachi',
  '/about/leadership': 'Leadership, History & Heritage | Pakistan Marine Academy, Karachi',
  '/about/newsroom': 'News & Announcements | Pakistan Marine Academy, Karachi',
  '/about/alumni-visitors': 'Alumni, Parents & Visitors | Pakistan Marine Academy, Karachi',
  '/admissions': 'Admissions | Pakistan Marine Academy, Karachi',
  '/admissions/steps': '8 Steps to Admission | Pakistan Marine Academy, Karachi',
  '/admissions/apply': 'Admissions Contact & Inquiry | Pakistan Marine Academy, Karachi',
  '/academics': 'Academic Information | Pakistan Marine Academy, Karachi',
  '/academics/programs': 'Programs & Course Guide | Pakistan Marine Academy, Karachi',
  '/regimental-life': 'Cadet Life | Pakistan Marine Academy, Karachi',
  '/regimental-life/honor-board': 'Cadet Leadership & Recognition | Pakistan Marine Academy, Karachi',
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

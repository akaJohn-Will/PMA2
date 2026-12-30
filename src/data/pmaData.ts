/**
 * ============================================================================
 * PAKISTAN MARINE ACADEMY (PMA), KARACHI — CENTRALIZED EDITABLE DATA FILE
 * ============================================================================
 * Non-technical guide: See CONTENT_EDITING_GUIDE.md in the project root.
 *
 * All website text, media slots, albums, downloads, video URL, house names,
 * social links, admission steps, facilities, and contact details live here.
 *
 * Notice: Items marked "awaiting verification" or "[PMA confirmation required]"
 * MUST be confirmed with official PMA authorities before public launch.
 * Generic maritime images inside /src/assets/images/ are ILLUSTRATIVE prototype
 * visuals and MUST be replaced with authorized PMA photography before launch.
 */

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
  | '/downloads';

/** Helper type allowing dynamic album sub-routes such as `/media/passing-out-parades` */
export type AppDestination = RoutePath | `/media/${string}`;

/* ============================================================================
 * 1. SITE IDENTITY, DISCLAIMER & CONTACT DETAILS
 * ============================================================================ */
export const SITE_CONFIG = {
  shortName: 'PMA Karachi',
  fullName: 'Pakistan Marine Academy',
  locationShort: 'Karachi',
  ministryLine: 'Ministry of Maritime Affairs · Government of Pakistan',
  disclaimer:
    'Independent concept website for presentation and review. Not an official Pakistan Marine Academy website.',
  officialWebsiteUrl: 'https://pakistanmarineacademy.edu.pk/',
  ntsWebsiteUrl: 'https://www.nts.org.pk/',
  mottoPlaceholder:
    '[PMA confirmation required: Confirm official Academy motto and preferred tagline.]',
  intakeBannerText: 'Cadet Admissions — Nautical Science & Marine Engineering (Verification Pending)',
  contact: {
    addressLine1: 'Hawksbay Road, Mauripur',
    addressLine2: 'Karachi-75780, Pakistan',
    phone: '+92-21-99241201 to +92-21-99241205',
    fax: '+92-21-99241206',
    email: 'info@pakistanmarineacademy.edu.pk',
    hoursNote: '[PMA confirmation required: Current public visiting & office hours]',
  },
} as const;

/* ============================================================================
 * 2. HOMEPAGE HERO VIDEO (EDITABLE)
 * ============================================================================ */
export const HERO_VIDEO = {
  /** Original owner-supplied URL */
  url: 'https://youtu.be/WnIF23Oi9vE?si=PhKdo8iGXOvLRr1Z',
  /** YouTube Video ID extracted from the URL above */
  youtubeId: 'WnIF23Oi9vE',
  /** Privacy-enhanced embed URL used in the hero background frame */
  embedUrl:
    'https://www.youtube-nocookie.com/embed/WnIF23Oi9vE?autoplay=1&mute=1&loop=1&playlist=WnIF23Oi9vE&controls=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1',
  /** Privacy-enhanced interactive player URL for modal playback */
  playerEmbedUrl:
    'https://www.youtube-nocookie.com/embed/WnIF23Oi9vE?autoplay=1&rel=0&modestbranding=1&playsinline=1',
  /** Note: Do not invent the video's title, publisher, or subject matter */
  note: 'Owner-supplied YouTube video reference. Verify playback rights and embedding permission prior to public release.',
} as const;

/* ============================================================================
 * 3. MEDIA SLOTS & ASSET INVENTORY (GENERIC ILLUSTRATIVE PROTOTYPE IMAGERY)
 * ============================================================================
 * Zero USMMA images are used. The images below are generated generic maritime
 * visuals intended strictly to illustrate layout during review. Replace `src`
 * with authorized PMA photographs before public release.
 */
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
    alt: 'Illustrative coastal maritime academy campus at golden hour (generic prototype image)',
    slotLabel: 'Hero Fallback Image',
    purpose: 'Homepage hero fallback when YouTube video is paused or switched to still view',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  aboutCampus: {
    id: 'aboutCampus',
    src: ILLUSTRATIVE_ASSETS.campus,
    alt: 'Illustrative coastal maritime academic block exterior (generic prototype image)',
    slotLabel: 'Campus Academic Block',
    purpose: 'Homepage About section and About PMA main hero image',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  bridgeSimulator: {
    id: 'bridgeSimulator',
    src: ILLUSTRATIVE_ASSETS.bridgeSim,
    alt: 'Illustrative ship bridge simulator with curved horizon screen and radar consoles (generic prototype image)',
    slotLabel: 'Bridge & Navigation Simulator',
    purpose: 'Academics overview hero and Facilities simulator showcase',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  engineWorkshop: {
    id: 'engineWorkshop',
    src: ILLUSTRATIVE_ASSETS.engineWorkshop,
    alt: 'Illustrative marine engineering diesel propulsion workshop (generic prototype image)',
    slotLabel: 'Marine Engineering Workshop',
    purpose: 'Facilities engineering workshops and Marine Engineering showcase',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  graduationCadets: {
    id: 'graduationCadets',
    src: ILLUSTRATIVE_ASSETS.paradeGround,
    alt: 'Illustrative ceremonial coastal parade ground and flagpole plaza at dawn (generic prototype image)',
    slotLabel: 'Admissions & Ceremonial Ground',
    purpose: 'Admissions overview hero image and showcase carousel slide',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  athleticsField: {
    id: 'athleticsField',
    src: ILLUSTRATIVE_ASSETS.paradeGround,
    alt: 'Illustrative coastal parade and physical readiness grounds (generic prototype image)',
    slotLabel: 'Physical Training & Grounds',
    purpose: 'Athletics overview hero and homepage showcase carousel',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  cadetFormation: {
    id: 'cadetFormation',
    src: ILLUSTRATIVE_ASSETS.paradeGround,
    alt: 'Illustrative maritime ceremonial parade square representing cadet life and drill (generic prototype image)',
    slotLabel: 'Cadet Life & Drill',
    purpose: 'Homepage Cadet Life preview, Cadet Life page, and Cadet Awards page',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  shipboardTraining: {
    id: 'shipboardTraining',
    src: ILLUSTRATIVE_ASSETS.vesselSea,
    alt: 'Illustrative merchant cargo vessel sailing on open ocean at sunrise (generic prototype image)',
    slotLabel: 'Shipboard Training & Apprenticeship',
    purpose: 'Homepage Training preview, Shipboard Training & Apprenticeship pages',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  heritageBuilding: {
    id: 'heritageBuilding',
    src: ILLUSTRATIVE_ASSETS.campus,
    alt: 'Illustrative maritime academy main building representing institutional heritage (generic prototype image)',
    slotLabel: 'Leadership & Heritage',
    purpose: 'Leadership & History page feature card',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  campusLocation: {
    id: 'campusLocation',
    src: ILLUSTRATIVE_ASSETS.campus,
    alt: 'Illustrative coastal academy grounds representing Karachi campus location (generic prototype image)',
    slotLabel: 'Campus & Location',
    purpose: 'Campus & Location and Facilities hero images',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  libraryResources: {
    id: 'libraryResources',
    src: ILLUSTRATIVE_ASSETS.libraryHall,
    alt: 'Illustrative university maritime library and study hall with coastal windows (generic prototype image)',
    slotLabel: 'Academic Library',
    purpose: 'Programs & Course Catalog library section and Facilities library card',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  alumniVisitorsHero: {
    id: 'alumniVisitorsHero',
    src: ILLUSTRATIVE_ASSETS.libraryHall,
    alt: 'Illustrative academy study and reception hall for visitors and alumni (generic prototype image)',
    slotLabel: 'Alumni & Visitors',
    purpose: 'Alumni, Parents & Visitor Guide hero image',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
  sportsHighlight: {
    id: 'sportsHighlight',
    src: ILLUSTRATIVE_ASSETS.engineWorkshop,
    alt: 'Illustrative maritime technical training and readiness showcase (generic prototype image)',
    slotLabel: 'Training & Readiness',
    purpose: 'Sports highlight hero and homepage showcase carousel',
    sourceUrl: 'Generated generic illustrative maritime artwork',
    licenseStatus: 'Generic prototype image — replace with authorized PMA asset',
    isIllustrative: true,
    replacementStatus: 'Illustrative generic maritime image — awaiting authorized PMA photo',
  },
};

/**
 * Convenience string lookup mirroring original IMAGES structure
 * so existing page components remain structurally identical.
 */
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
 * 4. NAVIGATION MENU — EXACT 8 MAIN NAVIGATION TABS & DROPDOWNS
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
      { label: 'Admission Process', to: '/admissions/steps' },
      { label: 'Eligibility Criteria', to: '/admissions', sectionId: 'eligibility' },
      { label: 'Selection Process', to: '/admissions/steps', sectionId: 'selection' },
      { label: 'Medical Requirements', to: '/admissions', sectionId: 'medical' },
      { label: 'Merit Lists & Results', to: '/downloads', sectionId: 'merit-lists' },
      { label: 'Scholarships & Financial Assistance', to: '/admissions', sectionId: 'scholarships' },
      { label: 'Campus Visits', to: '/about/alumni-visitors', sectionId: 'visits' },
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
      { label: 'Life at PMA', to: '/regimental-life', sectionId: 'overview' },
      { label: 'Cadet Divisions & Houses', to: '/regimental-life', sectionId: 'houses' },
      { label: 'Leadership & Ethics', to: '/regimental-life/honor-board', sectionId: 'leadership' },
      { label: 'Cadet Uniforms', to: '/regimental-life', sectionId: 'uniforms' },
      { label: 'Health Services', to: '/regimental-life', sectionId: 'health' },
      { label: 'Counselling & Personal Development', to: '/regimental-life', sectionId: 'counselling' },
      { label: 'Athletics & Sports', to: '/athletics' },
      { label: 'Awards & Achievements', to: '/regimental-life/honor-board', sectionId: 'awards' },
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
      { label: 'Simulator-Based Training', to: '/facilities', sectionId: 'bridge-sim' },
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
      { label: 'Passing-Out Parades', to: '/media/passing-out-parades' },
      { label: 'Training & Practical Activities', to: '/media/training-practical' },
      { label: 'Sports & Athletics', to: '/media/sports-athletics' },
      { label: 'Campus & Facilities', to: '/media/campus-facilities' },
      { label: 'Official Visits & Events', to: '/media/official-visits' },
      { label: 'Cadet Life', to: '/media/cadet-life' },
      { label: 'Professional Training', to: '/media/professional-training' },
      { label: 'Video Gallery', to: '/media/video-gallery' },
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
 * 5. CADET HOUSES / DIVISIONS (EDITABLE — VERIFY WITH PMA)
 * ============================================================================ */
export interface CadetHouse {
  name: string;
  status: 'Reported in public sources' | 'Owner-provided — verify spelling & status';
  note: string;
}

export const CADET_HOUSES: CadetHouse[] = [
  {
    name: 'Jinnah',
    status: 'Reported in public sources',
    note: 'House history, colour, motto, and achievements pending PMA verification.',
  },
  {
    name: 'Iqbal',
    status: 'Reported in public sources',
    note: 'House history, colour, motto, and achievements pending PMA verification.',
  },
  {
    name: 'Qasim',
    status: 'Reported in public sources',
    note: 'House history, colour, motto, and achievements pending PMA verification.',
  },
  {
    name: 'Tippu',
    status: 'Reported in public sources',
    note: 'House history, colour, motto, and achievements pending PMA verification.',
  },
  {
    name: 'Jauhar',
    status: 'Reported in public sources',
    note: 'House history, colour, motto, and achievements pending PMA verification.',
  },
  {
    name: 'Liaqat',
    status: 'Owner-provided — verify spelling & status',
    note: 'Additional house name supplied by project owner; confirm official list, spelling, and count with PMA.',
  },
];

/* ============================================================================
 * 6. ACADEMIC PROGRAMS & DEPARTMENTS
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
      'Unmarried male Pakistani citizens; FSc Pre-Engineering / A-Level equivalent (Physics, Chemistry, Mathematics) per current intake circular; STCW medical fitness.',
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
      'Unmarried male Pakistani citizens; FSc Pre-Engineering / A-Level equivalent (Physics, Chemistry, Mathematics) per current intake circular; STCW medical fitness.',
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
      'Male Pakistani citizens; SSC (Matriculation) or equivalent, age 18–25, medically fit with normal colour vision — verify against latest circular.',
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
 * 7. ADMISSIONS — CADET NAUTICAL SCIENCE & MARINE ENGINEERING ONLY
 * ============================================================================
 * IMPORTANT:
 * - Applies specifically to Cadet Nautical Science & Cadet Marine Engineering.
 * - Does NOT automatically apply to GP-III.
 * - PET (Physical Efficiency Test) is deliberately EXCLUDED from the 8 steps
 *   below and documented in its OWN separate selection-stage object.
 */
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
      'Generally issued approximately 1.5 to 2 weeks before the examination (approximate owner-supplied timeline; not a guaranteed official rule).',
    checklistDesc: 'Download/print roll-number slip ~1.5–2 weeks before exam (approx.).',
    note: 'Approximate owner-supplied timeline',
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
    checklistDesc: '[Editable slot] Follow official reporting dates & documentation checklist.',
    note: 'Placeholder wording pending official intake circular',
  },
];

/**
 * SEPARATE SELECTION STAGE: PET & INTERVIEW
 * Kept strictly separate from the 8-step block above per project requirements.
 */
export const PET_INTERVIEW_STAGE = {
  heading: 'Separate Selection Stage: Physical Efficiency Test (PET) & Interview',
  appliesTo: 'Cadet Nautical Science & Cadet Marine Engineering Only',
  summary:
    'Candidates who pass the required medical fitness examination proceed to the Physical Efficiency Test (PET) and personal interview. PET and interview are usually scheduled at the same selection centre and often on the same date; in some cases, the interview may take place the following day after PET.',
  priorityNotice:
    'The official call letter and schedule issued by Pakistan Marine Academy always take priority.',
  items: [
    'Triggered after qualifying the NTS entrance examination and passing the required medical examination.',
    'PET and interview are usually conducted at the same selection centre.',
    'Interview is often held on the same date as PET, or on the following day in some cases.',
    'Exact standards, reporting time, venue, and required kit must be confirmed from the official call letter.',
  ],
};

/**
 * NTS TEST CENTRES — Editable Placeholder + Historical Reference Note
 */
export const NTS_TEST_CENTRES = {
  placeholderNotice:
    '[PMA confirmation required: Current NTS entrance examination centres and locations.]',
  historicalReferenceNote:
    'Note: Previously published PMA admission forms referenced major cities including Karachi, Lahore, Islamabad, Peshawar, Quetta, Multan, Sukkur, Abbottabad, Muzaffarabad (AJK), and Gwadar. Final active test centres vary by intake cycle and must be verified against the official current NTS/PMA advertisement.',
};

/**
 * SEPARATE GP-III ADMISSION NOTICE
 */
export const GP_III_ADMISSIONS_NOTICE = {
  heading: 'GP-III Admissions (Separate Procedure)',
  summary:
    'The Cadet Nautical Science and Cadet Marine Engineering NTS entrance process described above does NOT automatically apply to the General Purpose-III (GP-III) program.',
  status:
    '[PMA confirmation required: Current official GP-III admission procedure, intake dates, required forms, age limits, and fee structure.]',
};

/* ============================================================================
 * 8. NEWS, NOTICES, MERIT LISTS & CATEGORIZED DOWNLOADS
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
    date: 'Verification Pending',
    title: 'Cadet Admissions Notice (Nautical Science & Marine Engineering)',
    summary:
      'Editable slot for the latest official PMA Cadet Batch intake advertisement, schedule, and NTS registration details.',
    fullText:
      'This is an editable presentation placeholder. No specific intake deadline or advertisement is fabricated here. Replace this entry in src/data/pmaData.ts with the verified official Pakistan Marine Academy admission circular once released for the active batch.',
    audienceLabel: 'Status: Awaiting official notice',
    category: 'admissions',
  },
  {
    id: 'merit-list-placeholder',
    date: 'Verification Pending',
    title: 'Final Merit Lists & Joining Letters',
    summary:
      'Editable slot for official PMA merit lists (e.g. Cadet Nautical Science, Marine Engineering, and GP-III cohorts).',
    fullText:
      'Public records indicate PMA publishes batch merit lists and admission letters on pakistanmarineacademy.edu.pk. For accuracy in this independent concept website, specific PDFs are not mirrored here. Add verified official URLs or authorized files in src/data/pmaData.ts when ready.',
    audienceLabel: 'Status: Awaiting official document',
    category: 'admissions',
  },
  {
    id: 'academy-events-placeholder',
    date: 'Verification Pending',
    title: 'Passing-Out Parades & Academy Announcements',
    summary:
      'Editable slot for verified press releases, passing-out parade announcements, and Ministry of Maritime Affairs notices.',
    fullText:
      'Use this slot to publish verified announcements, official ceremony dates, and academy news released by Pakistan Marine Academy or the Federal Ministry of Maritime Affairs. Do not publish unverified dates or quotes.',
    audienceLabel: 'Status: Editable placeholder',
    category: 'academy',
  },
  {
    id: 'stw-gp3-placeholder',
    date: 'Verification Pending',
    title: 'Seamen Training Wing (STW) & GP-III Schedule',
    summary:
      'Editable slot for official GP-III intake notices and post-sea professional course calendars.',
    fullText:
      'Because GP-III and post-sea courses operate on a separate schedule from the Cadet Nautical Science and Marine Engineering intake, place verified STW circulars and course calendars here.',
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
    audienceLabel: 'Status: Editable placeholder',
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
  status: 'Awaiting official document' | 'Available';
  href: string;
  description: string;
}

export const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    id: 'dl-cadet-ad',
    sectionId: 'advertisements',
    title: 'Cadet Batch Admission Advertisement (Nautical Science & Marine Engineering)',
    category: 'Admission Advertisements',
    status: 'Awaiting official document',
    href: '',
    description: 'Attach the verified current-batch intake advertisement PDF or official announcement link.',
  },
  {
    id: 'dl-gp3-ad',
    sectionId: 'advertisements',
    title: 'GP-III Intake Advertisement (Seamen Training Wing — Separate Process)',
    category: 'Admission Advertisements',
    status: 'Awaiting official document',
    href: '',
    description: 'Separate from cadet admissions; upload verified GP-III advertisement when released.',
  },
  {
    id: 'dl-cadet-form',
    sectionId: 'forms',
    title: 'Cadet Application Form (Nautical Science & Marine Engineering)',
    category: 'Prospectus & Application Forms',
    status: 'Awaiting official document',
    href: '',
    description: 'Attach the verified current-batch PDF or official NTS application portal URL.',
  },
  {
    id: 'dl-prospectus',
    sectionId: 'forms',
    title: 'Official Academy Prospectus / Information Brochure',
    category: 'Prospectus & Application Forms',
    status: 'Awaiting official document',
    href: '',
    description: 'Upload the official PMA prospectus once authorized for publication.',
  },
  {
    id: 'dl-gp3-form',
    sectionId: 'forms',
    title: 'GP-III & Post-Sea Training Application Forms (STW)',
    category: 'Prospectus & Application Forms',
    status: 'Awaiting official document',
    href: '',
    description: 'Separate Seamen Training Wing application forms — awaiting official document.',
  },
  {
    id: 'dl-merit-list',
    sectionId: 'merit-lists',
    title: 'Selected Candidates Final Merit List',
    category: 'Merit Lists & Joining Letters',
    status: 'Awaiting official document',
    href: '',
    description: 'Link verified official merit list PDFs released on pakistanmarineacademy.edu.pk.',
  },
  {
    id: 'dl-joining-letter',
    sectionId: 'merit-lists',
    title: 'Joining & Reporting Instructions Template',
    category: 'Merit Lists & Joining Letters',
    status: 'Awaiting official document',
    href: '',
    description: 'Placeholder for official joining instructions issued alongside call letters.',
  },
  {
    id: 'dl-academic-calendar',
    sectionId: 'curricula',
    title: 'Academic Calendar & Associate Degree Syllabus Outlines',
    category: 'Course Curricula',
    status: 'Awaiting official document',
    href: '',
    description: 'Placeholder for current semester calendar and NED-affiliated course outlines.',
  },
  {
    id: 'dl-gp3-syllabus',
    sectionId: 'curricula',
    title: 'GP-III & Post-Sea Course Curriculum Guide',
    category: 'Course Curricula',
    status: 'Awaiting official document',
    href: '',
    description: 'Confirm current syllabus structure and duration with the Seamen Training Wing.',
  },
  {
    id: 'dl-medical-guide',
    sectionId: 'training-docs',
    title: 'Medical & STCW Fitness Guidelines',
    category: 'Training Documents',
    status: 'Awaiting official document',
    href: '',
    description: 'Placeholder for official medical fitness instructions issued with call letters.',
  },
  {
    id: 'dl-apprenticeship-doc',
    sectionId: 'training-docs',
    title: 'Shipboard / Workshop Apprenticeship Guidance',
    category: 'Training Documents',
    status: 'Awaiting official document',
    href: '',
    description: 'Placeholder for verified sea-time and workshop training documentation.',
  },
  {
    id: 'dl-general-notice',
    sectionId: 'notices',
    title: 'Current Official Academy Notices & Circulars',
    category: 'Official Notices',
    status: 'Awaiting official document',
    href: '',
    description: 'Replace with verified PDF circulars issued by PMA administration.',
  },
];

/* ============================================================================
 * 9. MEDIA GALLERY & ALBUM-BASED ARCHITECTURE (ILLUSTRATIVE PROTOTYPE DATA)
 * ============================================================================ */
export type MediaItemType = 'photo' | 'video';

export interface MediaGalleryItem {
  id: string;
  type: MediaItemType;
  title: string;
  caption: string;
  alt: string;
  src: string;
  youtubeId?: string;
  dateLabel: string;
  isIllustrative: boolean;
}

export interface MediaAlbum {
  id: string;
  title: string;
  category: 'Photos' | 'Videos';
  description: string;
  eventDate: string;
  coverImage: string;
  coverAlt: string;
  isIllustrative: boolean;
  published: boolean;
  items: MediaGalleryItem[];
}

export const MEDIA_ALBUMS: MediaAlbum[] = [
  {
    id: 'passing-out-parades',
    title: 'Passing-Out Parades',
    category: 'Photos',
    description:
      'Album slot for authorized passing-out parade and ceremonial commissioning photography at PMA Karachi.',
    eventDate: 'Date pending official archive',
    coverImage: ILLUSTRATIVE_ASSETS.paradeGround,
    coverAlt: 'Illustrative coastal ceremonial parade ground at dawn',
    isIllustrative: true,
    published: true,
    items: [
      {
        id: 'pop-1',
        type: 'photo',
        title: 'Ceremonial Parade Ground (Illustrative Slot)',
        caption:
          'Generic illustrative maritime parade ground image. Replace with authorized PMA passing-out parade photographs.',
        alt: 'Empty coastal ceremonial parade ground with flagpole plaza at dawn (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.paradeGround,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
      {
        id: 'pop-2',
        type: 'photo',
        title: 'Campus Ceremonial Approach (Illustrative Slot)',
        caption:
          'Generic illustrative coastal maritime campus image reserved for passing-out parade coverage.',
        alt: 'Coastal maritime academy campus at golden hour (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.campus,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'training-practical',
    title: 'Training & Practical Activities',
    category: 'Photos',
    description:
      'Album slot for authorized simulator exercises, engineering workshops, seamanship practice, and STCW drills.',
    eventDate: 'Date pending official archive',
    coverImage: ILLUSTRATIVE_ASSETS.bridgeSim,
    coverAlt: 'Illustrative ship bridge simulator console view',
    isIllustrative: true,
    published: true,
    items: [
      {
        id: 'tp-1',
        type: 'photo',
        title: 'Bridge Simulator Environment (Illustrative Slot)',
        caption:
          'Generic illustrative full-mission bridge simulator image. Replace with authorized PMA simulator room photography.',
        alt: 'Ship bridge simulator with curved horizon projection screen and radar consoles (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.bridgeSim,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
      {
        id: 'tp-2',
        type: 'photo',
        title: 'Diesel Propulsion Workshop (Illustrative Slot)',
        caption:
          'Generic illustrative marine engineering workshop image. Replace with authorized PMA workshop photography.',
        alt: 'Marine engineering diesel propulsion training workshop interior (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.engineWorkshop,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'sports-athletics',
    title: 'Sports & Athletics',
    category: 'Photos',
    description:
      'Album slot for authorized inter-house athletics, physical conditioning, and aquatic readiness activities.',
    eventDate: 'Date pending official archive',
    coverImage: ILLUSTRATIVE_ASSETS.paradeGround,
    coverAlt: 'Illustrative coastal grounds representing physical training area',
    isIllustrative: true,
    published: true,
    items: [
      {
        id: 'sa-1',
        type: 'photo',
        title: 'Outdoor Grounds & Conditioning Area (Illustrative Slot)',
        caption:
          'Generic illustrative coastal grounds image. Replace with verified PMA sports grounds and athletics event photography.',
        alt: 'Coastal parade and outdoor fitness grounds at dawn (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.paradeGround,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'campus-facilities',
    title: 'Campus & Facilities',
    category: 'Photos',
    description:
      'Album slot for academic blocks, simulators, library, workshops, and accommodation at Hawksbay Road, Karachi.',
    eventDate: 'Date pending official archive',
    coverImage: ILLUSTRATIVE_ASSETS.campus,
    coverAlt: 'Illustrative coastal maritime academy campus exterior',
    isIllustrative: true,
    published: true,
    items: [
      {
        id: 'cf-1',
        type: 'photo',
        title: 'Academic Block Exterior (Illustrative Slot)',
        caption:
          'Generic illustrative coastal academy exterior. Replace with authorized photography of PMA Hawksbay Road campus.',
        alt: 'Coastal maritime academy campus buildings at golden hour (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.campus,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
      {
        id: 'cf-2',
        type: 'photo',
        title: 'Library & Study Hall (Illustrative Slot)',
        caption:
          'Generic illustrative maritime study hall image. Replace with authorized PMA library photographs.',
        alt: 'University maritime library and study hall with coastal windows (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.libraryHall,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
      {
        id: 'cf-3',
        type: 'photo',
        title: 'Marine Engineering Workshop (Illustrative Slot)',
        caption:
          'Generic illustrative engineering training hall image. Replace with authorized PMA facility photos.',
        alt: 'Marine engineering training workshop with diesel propulsion machinery (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.engineWorkshop,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'official-visits',
    title: 'Official Visits & Events',
    category: 'Photos',
    description:
      'Album slot for verified delegations, Ministry of Maritime Affairs visits, and institutional seminars.',
    eventDate: 'Date pending official archive',
    coverImage: ILLUSTRATIVE_ASSETS.libraryHall,
    coverAlt: 'Illustrative academy reception and seminar hall',
    isIllustrative: true,
    published: true,
    items: [
      {
        id: 'ov-1',
        type: 'photo',
        title: 'Conference & Study Facility (Illustrative Slot)',
        caption:
          'Generic illustrative interior reserved for authorized coverage of official visits and institutional seminars.',
        alt: 'Bright coastal academy study and meeting hall (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.libraryHall,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'cadet-life',
    title: 'Cadet Life',
    category: 'Photos',
    description:
      'Album slot for residential life, cadet houses, classroom study, and routine campus activities.',
    eventDate: 'Date pending official archive',
    coverImage: ILLUSTRATIVE_ASSETS.paradeGround,
    coverAlt: 'Illustrative academy campus courtyard and plaza',
    isIllustrative: true,
    published: true,
    items: [
      {
        id: 'cl-1',
        type: 'photo',
        title: 'Morning Grounds (Illustrative Slot)',
        caption:
          'Generic illustrative coastal plaza image. Replace with authorized PMA cadet life photographs.',
        alt: 'Coastal maritime academy plaza at dawn (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.paradeGround,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
      {
        id: 'cl-2',
        type: 'photo',
        title: 'Study Hall Environment (Illustrative Slot)',
        caption:
          'Generic illustrative study hall image. Replace with authorized cadet academic study photos.',
        alt: 'Maritime library study desks overlooking coast (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.libraryHall,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'professional-training',
    title: 'Professional Training',
    category: 'Photos',
    description:
      'Album slot for post-sea courses, shipboard apprenticeship concepts, and Seamen Training Wing (STW) imagery.',
    eventDate: 'Date pending official archive',
    coverImage: ILLUSTRATIVE_ASSETS.vesselSea,
    coverAlt: 'Illustrative merchant cargo vessel at sunrise',
    isIllustrative: true,
    published: true,
    items: [
      {
        id: 'pt-1',
        type: 'photo',
        title: 'Merchant Vessel at Sea (Illustrative Slot)',
        caption:
          'Generic illustrative merchant cargo vessel image illustrating sea apprenticeship. PMA does not own training ships.',
        alt: 'Merchant cargo vessel sailing across calm open ocean at sunrise (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.vesselSea,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
      {
        id: 'pt-2',
        type: 'photo',
        title: 'Navigation Simulator Suite (Illustrative Slot)',
        caption:
          'Generic illustrative navigation simulator view illustrating STCW competency training.',
        alt: 'Modern ship bridge simulator consoles and horizon projection (illustrative image)',
        src: ILLUSTRATIVE_ASSETS.bridgeSim,
        dateLabel: 'Awaiting official date',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'video-gallery',
    title: 'Video Gallery',
    category: 'Videos',
    description:
      'Embedded YouTube video showcase. Currently features the owner-supplied reference video; add authorized PMA videos here.',
    eventDate: 'Owner-supplied reference',
    coverImage: ILLUSTRATIVE_ASSETS.campus,
    coverAlt: 'Video gallery thumbnail placeholder',
    isIllustrative: true,
    published: true,
    items: [
      {
        id: 'vid-hero-ref',
        type: 'video',
        title: 'Owner-Supplied YouTube Video',
        caption:
          'Reference video supplied by the project owner (ID: WnIF23Oi9vE). Title, publisher, and embedding permissions should be verified before public launch.',
        alt: 'Owner-supplied YouTube video preview thumbnail',
        src: ILLUSTRATIVE_ASSETS.campus,
        youtubeId: HERO_VIDEO.youtubeId,
        dateLabel: 'Verify metadata',
        isIllustrative: true,
      },
    ],
  },
];

/* ============================================================================
 * 10. FACILITIES SECTIONS (SHORE-BASED — NO SHIP FLEET OWNERSHIP)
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
 * 11. SOCIAL MEDIA LINKS (EDITABLE — ONLY ACTIVE WHEN VERIFIED)
 * ============================================================================ */
export interface SocialLinkItem {
  id: 'youtube' | 'facebook' | 'instagram' | 'x' | 'tiktok';
  label: string;
  url: string;
  verified: boolean;
  note: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    url: '',
    verified: false,
    note: 'PMA site displays a Facebook link prompt; confirm exact official handle/URL before activating.',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: '',
    verified: false,
    note: 'Confirm whether an official PMA YouTube channel exists before activating.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: '',
    verified: false,
    note: 'Unverified — leave empty until confirmed by PMA.',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    url: '',
    verified: false,
    note: 'Unverified — leave empty until confirmed by PMA.',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    url: '',
    verified: false,
    note: 'Unverified — leave empty until confirmed by PMA.',
  },
];

/* ============================================================================
 * 12. SHIPBOARD TRAINING PARTNERSHIPS & PNCO / KPT VERIFICATION NOTE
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
 * 13. CADET LIFE DAILY SCHEDULE PLACEHOLDER (DO NOT INVENT OFFICIAL TIMES)
 * ============================================================================ */
export const DAILY_SCHEDULE = [
  { time: 'Slot 01', task: '[Editable] Morning muster / physical training — confirm official schedule with PMA.' },
  { time: 'Slot 02', task: '[Editable] Breakfast and morning inspection — confirm official timings.' },
  { time: 'Slot 03', task: '[Editable] Morning academic classes and simulator sessions.' },
  { time: 'Slot 04', task: '[Editable] Lunch and midday break.' },
  { time: 'Slot 05', task: '[Editable] Afternoon workshops, laboratories, and practical training.' },
  { time: 'Slot 06', task: '[Editable] Evening games, sports, and athletics period.' },
  { time: 'Slot 07', task: '[Editable] Dinner and evening study period.' },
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
  { title: 'Home', section: 'Academy', description: 'Pakistan Marine Academy, Karachi concept overview.', to: '/' },
  { title: 'Academy Overview', section: 'About', description: 'Mission, history, affiliation, cadet houses, and overview.', to: '/about' },
  { title: 'History & Heritage', section: 'About', description: '1962 founding, Karachi relocation, and institutional milestones.', to: '/about/leadership', sectionId: 'history' },
  { title: 'Leadership & Administration', section: 'About', description: 'Commandant, governance under Ministry of Maritime Affairs, and houses.', to: '/about/leadership', sectionId: 'leadership' },
  { title: 'Campus & Location', section: 'About', description: '136-acre campus at Hawksbay Road, Mauripur, Karachi.', to: '/waterfront' },
  { title: 'Alumni, Parents & Visitors', section: 'About', description: 'Campus visit verification note and visitor contact details.', to: '/about/alumni-visitors' },
  { title: 'News & Announcements', section: 'About', description: 'Editable academy announcements and intake status slots.', to: '/about/newsroom' },
  { title: 'Admissions Overview', section: 'Admissions', description: 'Eligibility, medical requirements, scholarships placeholder, and separate GP-III note.', to: '/admissions' },
  { title: '8 Steps to Admission & PET/Interview', section: 'Admissions', description: 'Interactive 8-step readiness checklist and separate PET/Interview selection stage.', to: '/admissions/steps' },
  { title: 'Admissions Contact & Inquiry', section: 'Admissions', description: 'Applicant pathway selector, NTS portal link, and demonstration inquiry form.', to: '/admissions/apply' },
  { title: 'Academic Information', section: 'Academics', description: 'Departments, training progression, and NED University affiliation.', to: '/academics' },
  { title: 'Programs & Course Guide', section: 'Academics', description: 'Nautical Science, Marine Engineering, GP-III, Post-Sea, and short courses.', to: '/academics/programs' },
  { title: 'Cadet Life & Houses', section: 'Cadet Life', description: 'Cadet houses (Jinnah, Iqbal, Qasim, Tippu, Jauhar, Liaqat), uniforms, health, and counselling.', to: '/regimental-life' },
  { title: 'Leadership, Ethics & Awards', section: 'Cadet Life', description: 'Cadet leadership roles and editable awards placeholders.', to: '/regimental-life/honor-board' },
  { title: 'Athletics & Sports', section: 'Cadet Life', description: 'Physical fitness, sportsmanship, and athletics facilities placeholder.', to: '/athletics' },
  { title: 'Training Overview', section: 'Training', description: 'Pre-sea, practical seamanship, safety & survival, and post-sea training.', to: '/sea-year' },
  { title: 'Shipboard Training & Apprenticeship', section: 'Training', description: 'PNSC, KPT, and PNCO verification placeholder (PMA owns no training ship).', to: '/sea-year/vessels' },
  { title: 'Facilities Directory', section: 'Facilities', description: 'Accommodation, bridge/engine simulators, labs, library, sports, medical centre.', to: '/facilities' },
  { title: 'Media Gallery & Albums', section: 'Media', description: 'Album-based photo gallery and YouTube video showcase (illustrative prototype imagery).', to: '/media' },
  { title: 'Video Gallery', section: 'Media', description: 'Owner-supplied YouTube reference video player.', to: '/media/video-gallery' },
  { title: 'Downloads Center', section: 'Downloads', description: 'Admission advertisements, prospectus, forms, merit lists, curricula, and notices.', to: '/downloads' },
];

export const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'Pakistan Marine Academy (PMA), Karachi — Concept Website',
  '/about': 'About PMA | Pakistan Marine Academy, Karachi',
  '/about/leadership': 'Leadership, History & Heritage | Pakistan Marine Academy, Karachi',
  '/about/newsroom': 'News & Announcements | Pakistan Marine Academy, Karachi',
  '/about/alumni-visitors': 'Alumni, Parents & Visitors | Pakistan Marine Academy, Karachi',
  '/admissions': 'Admissions | Pakistan Marine Academy, Karachi',
  '/admissions/steps': 'Admission Process & PET/Interview | Pakistan Marine Academy, Karachi',
  '/admissions/apply': 'Admissions Contact & Inquiry | Pakistan Marine Academy, Karachi',
  '/academics': 'Academic Information | Pakistan Marine Academy, Karachi',
  '/academics/programs': 'Programs & Course Guide | Pakistan Marine Academy, Karachi',
  '/regimental-life': 'Cadet Life & Houses | Pakistan Marine Academy, Karachi',
  '/regimental-life/honor-board': 'Leadership, Ethics & Awards | Pakistan Marine Academy, Karachi',
  '/athletics': 'Athletics & Sports | Pakistan Marine Academy, Karachi',
  '/athletics/mariners-sports': 'Sports & Physical Readiness | Pakistan Marine Academy, Karachi',
  '/sea-year': 'Training Overview | Pakistan Marine Academy, Karachi',
  '/sea-year/vessels': 'Shipboard Training & Apprenticeship | Pakistan Marine Academy, Karachi',
  '/waterfront': 'Campus & Location | Pakistan Marine Academy, Karachi',
  '/waterfront/fleet': 'Simulators & Training Labs | Pakistan Marine Academy, Karachi',
  '/facilities': 'Facilities | Pakistan Marine Academy, Karachi',
  '/media': 'Media Gallery | Pakistan Marine Academy, Karachi',
  '/downloads': 'Downloads | Pakistan Marine Academy, Karachi',
};

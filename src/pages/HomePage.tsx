import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { AcademyImage } from '../components/AcademyImage';
import { PreFooterCta } from '../components/PreFooterCta';
import { ScrollReveal } from '../components/ScrollReveal';
import { useSiteData } from '../context/SiteDataContext';
import {
  ACADEMIC_PROGRAMS,
  ASSET_INVENTORY,
  HERO_VIDEO_EMBED_ID,
  IMAGES,
  NEWS_ITEMS,
  RoutePath,
} from '../data/pmaData';

interface HomePageProps {
  onNavigate: (to: RoutePath | `/media/${string}`, sectionId?: string) => void;
}

const SHOWCASE_SLIDES = [
  {
    src: IMAGES.sportsHighlight,
    alt: ASSET_INVENTORY.sportsHighlight.alt,
    slotLabel: ASSET_INVENTORY.sportsHighlight.slotLabel,
    objectClass: 'object-top',
  },
  {
    src: IMAGES.athleticsField,
    alt: ASSET_INVENTORY.athleticsField.alt,
    slotLabel: ASSET_INVENTORY.athleticsField.slotLabel,
    objectClass: 'object-center',
  },
  {
    src: IMAGES.graduationCadets,
    alt: ASSET_INVENTORY.graduationCadets.alt,
    slotLabel: ASSET_INVENTORY.graduationCadets.slotLabel,
    objectClass: 'object-top',
  },
  {
    src: IMAGES.bridgeSimulator,
    alt: ASSET_INVENTORY.bridgeSimulator.alt,
    slotLabel: ASSET_INVENTORY.bridgeSimulator.slotLabel,
    objectClass: 'object-center',
  },
  {
    src: IMAGES.engineWorkshop,
    alt: ASSET_INVENTORY.engineWorkshop.alt,
    slotLabel: ASSET_INVENTORY.engineWorkshop.slotLabel,
    objectClass: 'object-center',
  },
  {
    src: IMAGES.waterSurvival,
    alt: ASSET_INVENTORY.waterSurvival.alt,
    slotLabel: ASSET_INVENTORY.waterSurvival.slotLabel,
    objectClass: 'object-center',
  },
  {
    src: IMAGES.cadetFormation,
    alt: ASSET_INVENTORY.cadetFormation.alt,
    slotLabel: ASSET_INVENTORY.cadetFormation.slotLabel,
    objectClass: 'object-top',
  },
  {
    src: IMAGES.libraryResources,
    alt: ASSET_INVENTORY.libraryResources.alt,
    slotLabel: ASSET_INVENTORY.libraryResources.slotLabel,
    objectClass: 'object-top',
  },
];

const HOME_STATS = [
  { value: '1962', label: 'Originally Established' },
  { value: '136', label: 'Acres at Karachi Campus' },
  { value: '2 Yrs', label: 'Pre-Sea Associate Degree' },
  { value: '6*', label: 'Listed Cadet Houses (verify)' },
  { value: '~150', label: 'Approx. Seafarers Prepared Yearly*' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { heroCopy, aboutCopy, houses } = useSiteData();
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [heroMode, setHeroMode] = useState<'video' | 'image'>(() => {
    try {
      const saved = window.localStorage.getItem('pma_hero_mode');
      return saved === 'image' ? 'image' : 'video';
    } catch {
      return 'video';
    }
  });

  const handleHeroModeChange = (mode: 'video' | 'image') => {
    setHeroMode(mode);
    try {
      window.localStorage.setItem('pma_hero_mode', mode);
    } catch {
      // ignore storage errors
    }
  };

  const featuredNews = [NEWS_ITEMS[0], NEWS_ITEMS[1], NEWS_ITEMS[2]];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideDir(1);
      setSlideIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (nextIdx: number) => {
    setSlideDir(nextIdx > slideIndex ? 1 : -1);
    setSlideIndex(nextIdx);
  };

  const prevSlide = () => {
    setSlideDir(-1);
    setSlideIndex((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  };

  const nextSlide = () => {
    setSlideDir(1);
    setSlideIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
  };

  return (
    <div>
      {/* Hero Banner with Video / Image Toggle (no external YouTube links displayed) */}
      <section className="relative bg-[#0B2D63] text-white overflow-hidden">
        <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden">
          {/* Verified PMA Main Gate Image — shown in Image mode and as instant backdrop for Video mode */}
          <img
            src={IMAGES.heroCampus}
            alt={ASSET_INVENTORY.heroCampus.alt}
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
          />

          {/* Full-bleed muted background hero video when Video mode is active */}
          {heroMode === 'video' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden pointer-events-none select-none"
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${HERO_VIDEO_EMBED_ID}?autoplay=1&mute=1&loop=1&playlist=${HERO_VIDEO_EMBED_ID}&controls=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&playsinline=1`}
                title="Pakistan Marine Academy campus overview video"
                allow="autoplay; encrypted-media"
                tabIndex={-1}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full h-[56.25vw] min-h-full border-0 pointer-events-none"
              />
            </div>
          )}

          {/* Measured Dark Navy Scrim for crisp legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071E44]/88 via-[#0B2D63]/65 to-[#071E44]/30" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-section-lg w-full">
            <div className="max-w-2xl flex flex-col gap-gutter-lg">
              <h1 className="font-headline text-3xl sm:text-4xl lg:text-display-lg text-white text-balance drop-shadow-sm">
                {heroCopy.heading}
              </h1>
              <p className="font-body text-body-lg text-white/90 text-pretty">
                {heroCopy.subheading}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('/academics/programs')}
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 bg-cta-crimson hover:bg-cta-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white text-white font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Explore Programs
                </button>
              </div>
            </div>
          </div>

          {/* Visitor Video / Image Background Toggle */}
          <div className="absolute bottom-4 right-4 sm:right-6 z-20 flex flex-col items-end gap-2">
            <div
              role="group"
              aria-label="Hero background mode"
              className="inline-flex items-center rounded-sm bg-[#071E44]/85 backdrop-blur-xs border border-white/25 p-0.5 shadow-md"
            >
              <button
                type="button"
                aria-pressed={heroMode === 'video'}
                onClick={() => handleHeroModeChange('video')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm font-label text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  heroMode === 'video'
                    ? 'bg-academy-gold text-[#071E44]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  videocam
                </span>
                Video
              </button>
              <button
                type="button"
                aria-pressed={heroMode === 'image'}
                onClick={() => handleHeroModeChange('image')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm font-label text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  heroMode === 'image'
                    ? 'bg-academy-gold text-[#071E44]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  image
                </span>
                Image
              </button>
            </div>
            {heroMode === 'image' && (
              <span className="hidden sm:inline-block font-mono text-[10px] text-white/85 bg-[#071E44]/75 px-2.5 py-0.5 rounded-sm border border-white/15">
                Pakistan Marine Academy Main Gate, Hawksbay Road, Karachi
              </span>
            )}
          </div>
        </div>
      </section>

      {/* About the Academy */}
      <ScrollReveal>
        <section className="py-section-lg bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="w-10 h-1 bg-maritime-accent" />
              <h2 className="font-headline text-headline-lg text-[#0B2D63]">
                {aboutCopy.heading}
              </h2>
              <p className="font-body text-body-lg text-slate-600 text-pretty">
                {aboutCopy.body}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 bg-maritime-accent hover:bg-maritime-accent-hover text-white font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Learn More
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about/leadership')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 border border-[#0B2D63] text-[#0B2D63] hover:bg-[#F0F3FF] font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Leadership &amp; Houses
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about/alumni-visitors')}
                  className="inline-flex items-center gap-2 px-gutter-lg py-3 border border-slate-300 text-slate-700 hover:bg-slate-50 font-label text-label-lg uppercase tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Alumni &amp; Visitors
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 group">
              <div className="aspect-[4/3] overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
                <AcademyImage
                  src={IMAGES.aboutCampus}
                  alt={ASSET_INVENTORY.aboutCampus.alt}
                  slotLabel={ASSET_INVENTORY.aboutCampus.slotLabel}
                  isIllustrative={false}
                  className="w-full h-full object-cover object-center scale-[1.09] transition-transform duration-300 group-hover:scale-[1.12]"
                />
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Split Layout: Academics (Programs List) & Cadet Life */}
      <ScrollReveal>
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* Left Column: Academics */}
            <div className="py-section-lg lg:pr-12 flex flex-col gap-6">
              <div>
                <div className="w-10 h-1 bg-maritime-accent mb-3" />
                <h2 className="font-headline text-headline-lg text-[#0B2D63]">
                  Academics &amp; Training
                </h2>
                <p className="font-body text-body-md text-slate-600 mt-2">
                  Pre-sea degree streams, General Purpose-III rating training, and post-sea STCW
                  professional courses:
                </p>
              </div>

              <ul className="flex flex-col gap-5">
                {ACADEMIC_PROGRAMS.map((prog) => (
                  <li key={prog.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate('/academics/programs')}
                      className="text-left group flex items-start gap-3 cursor-pointer w-full"
                    >
                      <span
                        aria-hidden="true"
                        className="text-maritime-accent text-sm mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        ▸
                      </span>
                      <div className="flex flex-col">
                        <span className="font-title text-[17px] font-bold text-[#0F5C99] group-hover:text-[#0B2D63] group-hover:underline leading-snug">
                          {prog.title}
                        </span>
                        <span className="font-body text-body-sm text-slate-600 mt-0.5">
                          {prog.shortDesc}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/academics/programs')}
                  className="inline-flex items-center justify-center px-8 py-3 bg-cta-crimson hover:bg-cta-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2D63] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                >
                  Explore Programs
                </button>
              </div>
            </div>

            {/* Right Column: Cadet Life */}
            <div className="py-section-lg lg:pl-12 flex flex-col gap-6">
              <div>
                <div className="w-10 h-1 bg-maritime-accent mb-3" />
                <h2 className="font-headline text-headline-lg text-[#0B2D63]">Cadet Life</h2>
              </div>

              {/* Dotted pattern framing matching original layout */}
              <div
                className="p-4 sm:p-5 group cursor-pointer"
                style={{
                  backgroundImage: 'radial-gradient(#CBD5E1 1.25px, transparent 1.25px)',
                  backgroundSize: '12px 12px',
                }}
                onClick={() => onNavigate('/regimental-life')}
              >
                <div className="aspect-[3/2] overflow-hidden shadow-sm bg-white border border-slate-200">
                  <AcademyImage
                    src={IMAGES.cadetFormation}
                    alt={ASSET_INVENTORY.cadetFormation.alt}
                    slotLabel={ASSET_INVENTORY.cadetFormation.slotLabel}
                    isIllustrative={false}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/regimental-life')}
                  className="text-left font-title text-[19px] font-bold text-[#0F5C99] hover:underline cursor-pointer"
                >
                  Cadet Houses, Discipline &amp; Campus Routine
                </button>
                <p className="font-body text-body-md text-slate-600 text-pretty">
                  Cadets are organized into residential houses ({houses.map((h) => h.name).join(', ')}
                  ), guided by structured academic and physical readiness training.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/regimental-life')}
                    className="text-[#0B2D63] hover:text-maritime-accent font-label text-label-md uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    Explore Cadet Life →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/regimental-life/honor-board')}
                    className="text-[#0F5C99] hover:underline font-label text-label-md cursor-pointer"
                  >
                    Cadet Rewards &amp; Leadership
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Full-Width Ocean Blue Athletics Section with Interactive Image Carousel Slider */}
      <ScrollReveal>
        <section className="relative bg-gradient-to-br from-[#0F5C99] via-[#0B4A7E] to-[#083862] text-white py-section-lg overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div>
              <div className="w-10 h-1 bg-academy-gold mb-3" />
              <h2 className="font-headline text-headline-lg text-white">Athletics &amp; Training Highlights</h2>
            </div>

            {/* Split Image Carousel + Striped Dark Navy Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 shadow-xl overflow-hidden">
              {/* Left: Sliding Image Carousel — exact 3:2 framing matching native photo dimensions */}
              <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-[400px] w-full bg-[#0B2D63] overflow-hidden">
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={slideIndex}
                    initial={{ opacity: 0, x: slideDir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -slideDir * 40 }}
                    transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] }}
                    className="absolute inset-0"
                  >
                    <AcademyImage
                      src={SHOWCASE_SLIDES[slideIndex].src}
                      alt={SHOWCASE_SLIDES[slideIndex].alt}
                      slotLabel={SHOWCASE_SLIDES[slideIndex].slotLabel}
                      isIllustrative={false}
                      className={`w-full h-full object-cover ${SHOWCASE_SLIDES[slideIndex].objectClass}`}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Caption pill */}
                <div className="absolute bottom-4 left-4 z-10 max-w-[70%]">
                  <span className="inline-block font-mono text-[11px] bg-[#071E44]/85 text-white px-2.5 py-1 rounded-sm border border-white/15 truncate max-w-full">
                    {SHOWCASE_SLIDES[slideIndex].slotLabel}
                  </span>
                </div>

                {/* Prev/Next Controls on Bottom-Right Corner */}
                <div className="absolute bottom-4 right-0 z-10 flex items-center">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous showcase slide"
                    className="w-10 h-10 bg-maritime-accent hover:bg-maritime-accent-hover text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next showcase slide"
                    className="w-10 h-10 bg-maritime-accent hover:bg-maritime-accent-hover text-white border-l border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>

              {/* Right: Diagonal-Striped Dark Navy Panel */}
              <div
                className="p-8 sm:p-12 flex flex-col justify-center gap-5"
                style={{
                  backgroundColor: '#071E44',
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 2px, transparent 2px, transparent 10px)',
                }}
              >
                <div className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-academy-gold text-sm mt-1 shrink-0">
                    ▸
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-title text-xl font-bold text-white">
                      Physical Fitness &amp; PMA Athletics
                    </h3>
                    <p className="font-body text-body-md text-white/90 leading-relaxed max-w-md">
                      Physical conditioning, bridge and engine simulation, water-survival drills,
                      parade discipline, and inter-house sports are central to cadet life at
                      Pakistan Marine Academy, Karachi.
                    </p>
                  </div>
                </div>
                <div className="pl-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/athletics')}
                    className="px-7 py-3 bg-maritime-accent hover:bg-maritime-accent-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                  >
                    Athletics Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/athletics/mariners-sports')}
                    className="px-6 py-3 border border-white/60 hover:bg-white/10 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                  >
                    Sports &amp; Fitness
                  </button>
                </div>
              </div>
            </div>

            {/* Carousel Pagination Dots */}
            <div
              className="flex items-center justify-center gap-3 pt-1"
              role="tablist"
              aria-label="Athletics and campus photo slides"
            >
              {SHOWCASE_SLIDES.map((slide, idx) => (
                <button
                  key={`${slide.slotLabel}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIndex}
                  aria-label={`View slide ${idx + 1}`}
                  onClick={() => goToSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === slideIndex ? 'bg-academy-gold scale-110' : 'bg-white/85 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Split Layout: Shipboard Training & Apprenticeship + News & Notices */}
      <ScrollReveal>
        <section className="py-section-lg bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Shipboard Training & Apprenticeship */}
            <div className="flex flex-col gap-5">
              <div>
                <div className="w-10 h-1 bg-maritime-accent mb-3" />
                <h2 className="font-headline text-headline-lg text-[#0B2D63]">
                  Shipboard Training &amp; Apprenticeship
                </h2>
              </div>
              <article className="group border border-slate-200 overflow-hidden bg-slate-50 flex flex-col flex-1 transition-all duration-300 hover:shadow-md hover:border-[#0B2D63]">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <AcademyImage
                    src={IMAGES.shipboardTraining}
                    alt={ASSET_INVENTORY.shipboardTraining.alt}
                    slotLabel={ASSET_INVENTORY.shipboardTraining.slotLabel}
                    isIllustrative={false}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-title text-lg font-bold text-[#0F5C99]">
                      Practical Training Beyond the Classroom
                    </h3>
                    <p className="font-body text-body-md text-slate-600">
                      Pakistan Marine Academy does not own its own training ship. Graduates complete
                      practical sea service and workshop apprenticeships through external maritime
                      partners (including PNSC, KPT, and owner-flagged PNCO pending verification).
                    </p>
                    <p className="font-mono text-[11px] text-slate-500">
                      Photo: Port of Karachi maritime context (no authentic vessel deck photo supplied).
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('/sea-year')}
                      className="text-[#0B2D63] hover:text-maritime-accent font-label text-label-md uppercase tracking-wide transition-colors cursor-pointer"
                    >
                      Explore Training →
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/sea-year/vessels')}
                      className="text-[#0F5C99] hover:underline font-label text-label-md cursor-pointer"
                    >
                      Partners &amp; Verification
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* News, Notices & Downloads */}
            <div className="flex flex-col gap-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="w-10 h-1 bg-maritime-accent mb-3" />
                  <h2 className="font-headline text-headline-lg text-[#0B2D63]">
                    News, Notices &amp; Downloads
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/about/newsroom')}
                  className="text-[#0F5C99] hover:underline font-label text-label-md cursor-pointer pb-1 whitespace-nowrap"
                >
                  View All →
                </button>
              </div>
              <div className="flex flex-col divide-y divide-slate-200 border border-slate-200 bg-white flex-1">
                {featuredNews.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate('/downloads')}
                    className="text-left p-5 hover:bg-[#F0F3FF] transition-colors flex flex-col gap-1.5 cursor-pointer flex-1 justify-center"
                  >
                    <span className="font-mono text-label-md text-maritime-accent tabular-nums">
                      {item.date}
                    </span>
                    <h3 className="font-headline text-title-lg text-[#0B2D63] leading-snug">
                      {item.title}
                    </h3>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Key Institutional Facts */}
      <ScrollReveal>
        <section className="py-section-lg bg-[#0B2D63] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-gutter-xl">
            <div className="text-center flex flex-col gap-1">
              <h2 className="font-headline text-headline-lg text-white">At a Glance</h2>
              <p className="font-body text-xs text-white/70">
                *Items marked with an asterisk require confirmation with official PMA records.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-gutter-lg text-center">
              {HOME_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1 p-gutter-md bg-[#071E44] border border-white/15 transition-all duration-300 hover:border-academy-gold"
                >
                  <span className="font-headline text-display-md text-academy-gold tabular-nums">
                    {stat.value}
                  </span>
                  <span className="font-body text-body-sm text-white/85">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}

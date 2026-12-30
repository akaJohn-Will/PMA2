import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { AppDestination, NAV_ITEMS, RoutePath, SEARCH_INDEX } from '../data/pmaData';
import { sanitizeUrl } from '../lib/firebase';
import { PmaSeal } from './PmaSeal';

interface HeaderProps {
  currentPath: string;
  onNavigate: (to: AppDestination, sectionId?: string) => void;
}

const OPERATIONAL_DOT_CLASS = {
  open: 'bg-emerald-400',
  limited: 'bg-amber-400',
  closed: 'bg-rose-400',
  maintenance: 'bg-sky-300',
} as const;

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const { siteConfig, admissionCycle } = useSiteData();
  const [infoOpen, setInfoOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileTab, setExpandedMobileTab] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const safeApplyUrl = sanitizeUrl(admissionCycle.applicationUrl);
  const safeOfficialUrl = sanitizeUrl(siteConfig.officialWebsiteUrl) || 'https://pakistanmarineacademy.edu.pk/';

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 6);
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNav = (to: AppDestination, sectionId?: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigate(to, sectionId);
  };

  const isActive = (matchPrefixes: string[], navTo: RoutePath) => {
    if (navTo === '/') return currentPath === '/';
    return matchPrefixes.some(
      (prefix) => currentPath === prefix || currentPath.startsWith(`${prefix}/`)
    );
  };

  return (
    <div className="relative z-40">
      {/* Row 1: Institutional Context & Official Reference Strip */}
      <div className="bg-[#0B2D63] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => setInfoOpen((v) => !v)}
            aria-expanded={infoOpen}
            className="inline-flex items-center gap-2 text-xs text-white/95 hover:text-white cursor-pointer text-left"
          >
            <span
              className="material-symbols-outlined text-[15px] text-academy-gold shrink-0"
              aria-hidden="true"
            >
              anchor
            </span>
            <span className="underline underline-offset-2 font-body">
              Ministry of Maritime Affairs · Government of Pakistan
            </span>
          </button>

          <div className="flex items-center gap-3 text-[11px] text-white/90">
            <a
              href={safeOfficialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-academy-gold-soft underline underline-offset-2 transition-colors"
            >
              pakistanmarineacademy.edu.pk
            </a>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <button
              type="button"
              onClick={() => handleNav('/admin')}
              className="inline-flex items-center gap-1 hover:text-academy-gold-soft transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                lock
              </span>
              <span>Admin</span>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {infoOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="overflow-hidden bg-[#071E44] border-t border-white/10"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-white/90">
                <div className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-base text-academy-gold shrink-0"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <p>
                    <strong>Campus Location:</strong> {siteConfig.addressLine1},{' '}
                    {siteConfig.addressLine2}. Contact: {siteConfig.phone}.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-base text-academy-gold shrink-0"
                    aria-hidden="true"
                  >
                    public
                  </span>
                  <p>
                    <strong>Official Circulars:</strong> Verify active intake notices, merit lists,
                    and schedules at{' '}
                    <a
                      href={safeOfficialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-academy-gold-soft hover:text-white"
                    >
                      pakistanmarineacademy.edu.pk
                    </a>
                    .
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Row 2: Operational Status Indicator + Conditional Admission Action CTA */}
      <div className="bg-[#0B2D63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 text-sm font-body">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#071E44] border border-white/15 text-xs font-semibold text-white">
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full ${
                  OPERATIONAL_DOT_CLASS[siteConfig.operationalStatusState] ?? 'bg-emerald-400'
                }`}
              />
              <span>{siteConfig.operationalStatusLabel}</span>
            </span>
            <span className="text-xs text-white/80 hidden sm:inline">
              {admissionCycle.cycleName}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {admissionCycle.applicationStatus === 'OPEN' &&
              (safeApplyUrl ? (
                <a
                  href={safeApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 sm:px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white text-white text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap inline-flex items-center gap-1.5"
                >
                  <span>Apply Now</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNav('/admissions/apply')}
                  className="px-4 sm:px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white text-white text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap"
                >
                  Apply Now
                </button>
              ))}

            {admissionCycle.applicationStatus === 'UPCOMING' && (
              <button
                type="button"
                onClick={() => handleNav('/admissions')}
                className="px-4 sm:px-6 py-2.5 bg-[#071E44] border border-academy-gold text-academy-gold-soft hover:bg-academy-gold hover:text-[#071E44] text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                Admission Opening Soon
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav('/academics/programs')}
              className="px-4 sm:px-6 py-2.5 bg-transparent hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white text-white border border-white/30 text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Explore Programs
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Crisp White Sticky Primary Navigation Bar with 8 Main Tabs */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 group text-left cursor-pointer"
          >
            <div className="relative z-10 mt-0 sm:mt-4 transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-sm">
              <PmaSeal className="w-14 h-14 sm:w-[86px] sm:h-[86px]" />
            </div>
            <div className="flex flex-col leading-[1.1] tracking-[0.05em] uppercase">
              <span className="text-[10px] sm:text-[12px] font-bold text-[#4A5568]">
                Pakistan
              </span>
              <span className="text-[12px] sm:text-[15px] font-bold text-[#0B2D63]">
                Marine Academy
              </span>
              <span className="text-[10px] sm:text-[12px] font-bold text-[#4A5568] tracking-[0.14em]">
                Karachi
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links — Exactly 8 Main Tabs */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.matchPrefixes, item.to);
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => setOpenDropdown(item.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleNav(item.to)}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    className={`relative px-2.5 2xl:px-3 py-2 text-[12px] 2xl:text-[13px] font-bold uppercase tracking-[0.04em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-0.5 ${
                      active ? 'text-[#0B2D63]' : 'text-[#5A6572] hover:text-[#0B2D63]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] bg-maritime-accent" />
                    )}
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
                        role="menu"
                        className={`absolute ${
                          item.alignRight ? 'right-0' : 'left-0'
                        } top-full pt-2 w-72 z-50`}
                      >
                        <div className="bg-white text-light-on-surface border border-slate-200 border-t-2 border-t-[#0B2D63] rounded-b-md shadow-xl p-2 flex flex-col gap-0.5 max-h-[75vh] overflow-y-auto">
                          {item.children.map((sub, i) => (
                            <button
                              key={`${sub.label}-${i}`}
                              type="button"
                              role="menuitem"
                              onClick={() => handleNav(sub.to, sub.sectionId)}
                              className={`text-left px-3 py-2 rounded-sm hover:bg-[#F0F3FF] hover:text-[#0B2D63] transition-colors cursor-pointer font-body text-body-sm ${
                                i === 0 ? 'text-[#0B2D63] font-bold' : 'text-slate-700'
                              }`}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <button
              type="button"
              aria-label="Search PMA Karachi site"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
              className="ml-1 inline-flex items-center justify-center w-9 h-9 text-[#718096] hover:text-[#0B2D63] transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                {searchOpen ? 'close' : 'search'}
              </span>
            </button>
          </nav>

          {/* Tablet / Mobile Controls */}
          <div className="flex xl:hidden items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Search PMA Karachi site"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((v) => !v);
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center justify-center w-10 h-10 text-[#4A5568] hover:text-[#0B2D63] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {searchOpen ? 'close' : 'search'}
              </span>
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => {
                setMobileMenuOpen((v) => !v);
                setSearchOpen(false);
              }}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-slate-300 text-[#0B2D63] hover:bg-slate-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="overflow-hidden bg-[#F0F3FF] border-t border-slate-200 text-light-on-surface"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-gutter-md flex flex-col gap-gutter-md">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (searchResults.length > 0) {
                      handleNav(searchResults[0].to, searchResults[0].sectionId);
                    }
                  }}
                  className="flex items-center gap-gutter-md"
                >
                  <input
                    type="search"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search PMA programs, admissions, eligibility checker, cadet houses, media, or downloads..."
                    className="flex-1 px-gutter-md py-2 rounded-sm border border-slate-300 bg-white text-slate-900 font-body text-body-md focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
                  />
                  <button
                    type="submit"
                    className="px-gutter-lg py-2 bg-maritime-accent hover:bg-maritime-accent-hover text-white font-label text-label-lg transition-all duration-300 cursor-pointer whitespace-nowrap"
                  >
                    Search
                  </button>
                </form>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {searchResults.length > 0 ? (
                    searchResults.map((res) => (
                      <button
                        key={`${res.to}-${res.title}`}
                        type="button"
                        onClick={() => handleNav(res.to, res.sectionId)}
                        className="text-left p-3 rounded-sm bg-white border border-slate-200 hover:border-[#0B2D63] hover:bg-slate-50 transition-all duration-200 cursor-pointer"
                      >
                        <div className="font-label text-label-md text-maritime-accent">
                          {res.section}
                        </div>
                        <div className="font-headline text-title-md text-[#0B2D63]">
                          {res.title}
                        </div>
                        <div className="font-body text-body-sm text-slate-600 line-clamp-1">
                          {res.description}
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="font-body text-body-sm text-slate-600 col-span-full py-2">
                      No matching pages found for &ldquo;{searchQuery}&rdquo;. Try searching for
                      Admissions, Eligibility Checker, Nautical Science, Cadet Life, Training,
                      Facilities, Media, or Downloads.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile / Tablet Expandable Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="xl:hidden overflow-hidden bg-white border-t border-slate-200 text-slate-800 shadow-lg"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col divide-y divide-slate-200 max-h-[72vh] overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                  const expanded = expandedMobileTab === item.label;
                  return (
                    <div key={item.label} className="py-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleNav(item.to)}
                          className={`flex-1 text-left py-2 text-sm font-bold uppercase tracking-wide cursor-pointer ${
                            isActive(item.matchPrefixes, item.to)
                              ? 'text-maritime-accent'
                              : 'text-[#0B2D63]'
                          }`}
                        >
                          {item.label}
                        </button>
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={expanded}
                          onClick={() => setExpandedMobileTab(expanded ? null : item.label)}
                          className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#0B2D63] hover:bg-slate-100 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                            {expanded ? 'expand_less' : 'expand_more'}
                          </span>
                        </button>
                      </div>
                      {expanded && (
                        <div className="pl-3 flex flex-col gap-1 pb-2">
                          {item.children.map((sub, i) => (
                            <button
                              key={`${sub.label}-${i}`}
                              type="button"
                              onClick={() => handleNav(sub.to, sub.sectionId)}
                              className="text-left py-1.5 font-body text-body-sm text-slate-700 hover:text-[#0B2D63] cursor-pointer"
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}

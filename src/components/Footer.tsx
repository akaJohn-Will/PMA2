import { useSiteData } from '../context/SiteDataContext';
import { AppDestination, RoutePath, SITE_CONFIG } from '../data/pmaData';
import { sanitizeUrl } from '../lib/firebase';

interface FooterProps {
  onNavigate: (to: AppDestination, sectionId?: string) => void;
}

const FOOTER_LINKS: { label: string; to: RoutePath }[] = [
  { label: 'About', to: '/about' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Academics', to: '/academics' },
  { label: 'Cadet Life', to: '/regimental-life' },
  { label: 'Training', to: '/sea-year' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Media', to: '/media' },
  { label: 'Downloads', to: '/downloads' },
  { label: 'Athletics & Sports', to: '/athletics' },
  { label: 'News & Notices', to: '/about/newsroom' },
];

export function Footer({ onNavigate }: FooterProps) {
  const { siteConfig } = useSiteData();

  const youtubeUrl = sanitizeUrl(siteConfig.youtubeUrl);
  const facebookUrl = sanitizeUrl(siteConfig.facebookUrl);
  const instagramUrl = sanitizeUrl(siteConfig.instagramUrl);
  const xUrl = sanitizeUrl(siteConfig.xUrl);
  const tiktokUrl = sanitizeUrl(siteConfig.tiktokUrl);
  const officialUrl = sanitizeUrl(siteConfig.officialWebsiteUrl) || SITE_CONFIG.officialWebsiteUrl;
  const mapUrl = sanitizeUrl(siteConfig.mapUrl);

  return (
    <footer className="bg-light-primary text-light-on-primary pt-section pb-gutter-xl border-t-4 border-academy-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-primary-container">
        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <p className="font-headline text-title-lg text-light-on-primary">
            PAKISTAN MARINE ACADEMY
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">
            {siteConfig.addressLine1}
            <br />
            {siteConfig.addressLine2}
          </p>
          <p className="font-body text-body-sm text-light-on-primary-container pt-gutter-sm">
            Phone: <span className="font-mono tabular-nums">{siteConfig.phone}</span>
            <br />
            Email:{' '}
            <a href={`mailto:${siteConfig.email}`} className="underline hover:text-academy-gold">
              {siteConfig.email}
            </a>
            <br />
            Official Website:{' '}
            <a
              href={officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-academy-gold"
            >
              pakistanmarineacademy.edu.pk
            </a>
            {mapUrl && (
              <>
                <br />
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-academy-gold"
                >
                  Open in Google Maps →
                </a>
              </>
            )}
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <p className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
            Main Navigation
          </p>
          <div className="grid grid-cols-2 gap-gutter-sm">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.to}
                type="button"
                onClick={() => onNavigate(link.to)}
                className="text-left text-light-on-primary-container hover:text-academy-gold font-body text-body-sm transition-colors duration-300 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col items-start md:items-end justify-between gap-gutter-md">
          <div className="text-left md:text-right">
            <p className="font-headline text-title-lg text-academy-gold">Official Social Channels</p>
            <div className="flex flex-wrap md:justify-end gap-3 pt-3">
              {youtubeUrl && (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pakistan Marine Academy on YouTube"
                  title="YouTube"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-academy-gold/80 text-white hover:bg-academy-gold hover:text-light-primary text-xs font-label transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span>YouTube</span>
                </a>
              )}

              {facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pakistan Marine Academy on Facebook"
                  title="Facebook"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-academy-gold/80 text-white hover:bg-academy-gold hover:text-light-primary text-xs font-label transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              )}

              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pakistan Marine Academy on Instagram"
                  title="Instagram"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-academy-gold/80 text-white hover:bg-academy-gold hover:text-light-primary text-xs font-label transition-colors"
                >
                  <span>Instagram</span>
                </a>
              )}

              {xUrl && (
                <a
                  href={xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pakistan Marine Academy on X"
                  title="X"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-academy-gold/80 text-white hover:bg-academy-gold hover:text-light-primary text-xs font-label transition-colors"
                >
                  <span>X</span>
                </a>
              )}

              {tiktokUrl && (
                <a
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pakistan Marine Academy on TikTok"
                  title="TikTok"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-academy-gold/80 text-white hover:bg-academy-gold hover:text-light-primary text-xs font-label transition-colors"
                >
                  <span>TikTok</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-1">
            <span className="font-mono text-xs text-academy-gold-soft">
              {siteConfig.operationalStatusLabel}
            </span>
            <p className="font-body text-body-sm text-light-on-primary-container md:text-right">
              {SITE_CONFIG.ministryLine}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <span className="font-body text-body-sm text-light-on-primary-container">
          © {new Date().getFullYear()} Pakistan Marine Academy, Karachi.
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/media')}
            className="font-body text-body-sm text-light-on-primary-container hover:text-academy-gold transition-colors cursor-pointer"
          >
            Media Gallery
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/downloads')}
            className="font-body text-body-sm text-light-on-primary-container hover:text-academy-gold transition-colors cursor-pointer"
          >
            Downloads
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/about/alumni-visitors')}
            className="font-body text-body-sm text-light-on-primary-container hover:text-academy-gold transition-colors cursor-pointer"
          >
            Visitors &amp; Alumni
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/admissions/apply')}
            className="font-body text-body-sm text-light-on-primary-container hover:text-academy-gold transition-colors cursor-pointer"
          >
            Admissions Contact
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            className="font-body text-body-sm text-academy-gold-soft hover:text-white transition-colors cursor-pointer"
          >
            Admin CMS
          </button>
        </div>
      </div>
    </footer>
  );
}

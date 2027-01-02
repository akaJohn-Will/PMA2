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

interface SocialLinkConfig {
  key: string;
  label: string;
  url: string;
  icon: React.ReactNode;
}

export function Footer({ onNavigate }: FooterProps) {
  const { siteConfig } = useSiteData();

  const officialUrl = sanitizeUrl(siteConfig.officialWebsiteUrl) || SITE_CONFIG.officialWebsiteUrl;
  const mapUrl = sanitizeUrl(siteConfig.mapUrl);

  const socialLinks: SocialLinkConfig[] = [
    {
      key: 'youtube',
      label: 'YouTube',
      url: sanitizeUrl(siteConfig.youtubeUrl),
      icon: (
        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      key: 'facebook',
      label: 'Facebook',
      url: sanitizeUrl(siteConfig.facebookUrl),
      icon: (
        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      key: 'instagram',
      label: 'Instagram',
      url: sanitizeUrl(siteConfig.instagramUrl),
      icon: (
        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      ),
    },
    {
      key: 'x',
      label: 'X',
      url: sanitizeUrl(siteConfig.xUrl),
      icon: (
        <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      url: sanitizeUrl(siteConfig.tiktokUrl),
      icon: (
        <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      ),
    },
  ];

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
            <div className="flex flex-wrap md:justify-end gap-2.5 pt-3">
              {socialLinks.map((social) =>
                social.url ? (
                  <a
                    key={social.key}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pakistan Marine Academy on ${social.label}`}
                    title={social.label}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-academy-gold/80 text-white hover:bg-academy-gold hover:text-light-primary text-xs font-label transition-colors"
                  >
                    {social.icon}
                    <span>{social.label}</span>
                  </a>
                ) : (
                  <span
                    key={social.key}
                    title={`${social.label} URL not yet configured — set in Admin → Pages & Copy`}
                    aria-label={`${social.label} URL not yet configured`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-white/20 text-white/45 text-xs font-label cursor-default select-none"
                  >
                    {social.icon}
                    <span>{social.label}</span>
                  </span>
                )
              )}
            </div>
            <p className="font-body text-[11px] text-white/55 mt-2">
              Dimmed channels await verified official URLs (configurable in Admin CMS).
            </p>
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

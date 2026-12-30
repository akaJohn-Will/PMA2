import { AppDestination, RoutePath, SITE_CONFIG, SOCIAL_LINKS } from '../data/pmaData';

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
  return (
    <footer className="bg-light-primary text-light-on-primary pt-section pb-gutter-xl border-t-4 border-academy-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-primary-container">
        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <p className="font-headline text-title-lg text-light-on-primary">
            PAKISTAN MARINE ACADEMY
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">
            {SITE_CONFIG.contact.addressLine1}
            <br />
            {SITE_CONFIG.contact.addressLine2}
          </p>
          <p className="font-body text-body-sm text-light-on-primary-container pt-gutter-sm">
            Phone: <span className="font-mono tabular-nums">{SITE_CONFIG.contact.phone}</span>
            <br />
            Email:{' '}
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="underline hover:text-academy-gold"
            >
              {SITE_CONFIG.contact.email}
            </a>
            <br />
            Official Website:{' '}
            <a
              href={SITE_CONFIG.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-academy-gold"
            >
              pakistanmarineacademy.edu.pk
            </a>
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
            <p className="font-headline text-title-lg text-academy-gold">
              Official Channels (Editable)
            </p>
            <div className="flex flex-wrap md:justify-end gap-2 pt-2">
              {SOCIAL_LINKS.map((social) =>
                social.verified && social.url ? (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-sm border border-academy-gold text-light-on-primary hover:bg-academy-gold hover:text-light-primary text-xs font-label transition-colors"
                  >
                    {social.label}
                  </a>
                ) : (
                  <span
                    key={social.id}
                    title={social.note}
                    className="px-2.5 py-1 rounded-sm border border-white/20 text-white/55 text-xs font-body"
                  >
                    {social.label} (pending)
                  </span>
                )
              )}
            </div>
            <p className="font-body text-[11px] text-white/60 pt-2">
              Unverified social links remain inactive until confirmed with PMA.
            </p>
          </div>
          <p className="font-body text-body-sm text-light-on-primary-container md:text-right">
            {SITE_CONFIG.ministryLine}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <span className="font-body text-body-sm text-light-on-primary-container">
          {SITE_CONFIG.disclaimer}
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
        </div>
      </div>
    </footer>
  );
}

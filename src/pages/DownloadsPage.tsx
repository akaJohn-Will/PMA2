import { Breadcrumb } from '../components/Breadcrumb';
import { PreFooterCta } from '../components/PreFooterCta';
import { ScrollReveal } from '../components/ScrollReveal';
import { useSiteData } from '../context/SiteDataContext';
import {
  AppDestination,
  DOWNLOAD_CATEGORIES,
  DOWNLOAD_ITEMS,
  DownloadItem,
  SITE_CONFIG,
} from '../data/pmaData';
import { sanitizeUrl } from '../lib/firebase';

interface DownloadsPageProps {
  onNavigate: (to: AppDestination, sectionId?: string) => void;
}

export function DownloadsPage({ onNavigate }: DownloadsPageProps) {
  const { admissionCycle, siteConfig, documents } = useSiteData();
  const safeOfficialUrl =
    sanitizeUrl(siteConfig.officialWebsiteUrl) || SITE_CONFIG.officialWebsiteUrl;
  const safeProspectusUrl = sanitizeUrl(admissionCycle.prospectus.pdfUrl);

  // Start with default slots (incorporating active prospectus config)
  const defaultMapped: DownloadItem[] = DOWNLOAD_ITEMS.map((doc) => {
    if (doc.id === 'dl-prospectus') {
      return {
        ...doc,
        title: `${admissionCycle.prospectus.title}${
          admissionCycle.prospectus.year ? ` (${admissionCycle.prospectus.year})` : ''
        }`,
        description: admissionCycle.prospectus.fileSize
          ? `${admissionCycle.prospectus.description} (${admissionCycle.prospectus.fileSize})`
          : admissionCycle.prospectus.description,
        status:
          admissionCycle.prospectus.available && safeProspectusUrl
            ? 'Available'
            : 'Awaiting Official PDF',
        href: safeProspectusUrl,
      };
    }
    return doc;
  });

  // Merge live Firestore documents (published ones appear first in each section)
  const cloudDocs: DownloadItem[] = documents
    .filter((d) => d.published)
    .map((d) => {
      const safeHref = sanitizeUrl(d.href);
      return {
        id: d.id,
        sectionId: d.sectionId,
        title: d.title,
        category: d.category,
        description: d.fileSize ? `${d.description} (${d.fileSize})` : d.description,
        href: safeHref,
        status: safeHref ? 'Available' : 'Awaiting Official PDF',
      };
    });

  const itemsList: DownloadItem[] = [
    ...cloudDocs,
    ...defaultMapped.filter(
      (def) =>
        !cloudDocs.some(
          (c) =>
            c.id === def.id ||
            (c.sectionId === def.sectionId &&
              c.title.trim().toLowerCase() === def.title.trim().toLowerCase())
        )
    ),
  ];

  return (
    <div>
      <section className="bg-light-primary text-light-on-primary py-section-lg border-b-4 border-academy-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-md">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Downloads' }]}
            onNavigate={onNavigate}
          />
          <h1 className="font-headline text-display-md text-light-on-primary">Downloads</h1>
          <p className="font-body text-body-lg text-light-on-primary-container max-w-3xl">
            Central directory for Pakistan Marine Academy admission advertisements, prospectus and
            application forms, merit lists, course curricula, training documents, and official
            notices. Managed live via Admin → Documents.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF9E6] border-b border-academy-gold/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-gutter-md flex items-start gap-3">
          <span
            className="material-symbols-outlined text-light-tertiary shrink-0"
            aria-hidden="true"
          >
            info
          </span>
          <p className="font-body text-body-sm text-light-on-surface">
            <strong>No Fabricated Downloads:</strong> Slots marked &ldquo;Awaiting Official
            PDF&rdquo; are placeholders until authorized PDFs are uploaded in Admin → Documents.
            Verify live circulars on{' '}
            <a
              href={safeOfficialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-light-secondary font-bold"
            >
              pakistanmarineacademy.edu.pk
            </a>
            .
          </p>
        </div>
      </section>

      <section className="py-section bg-white border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-wrap gap-2">
          {DOWNLOAD_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                document
                  .getElementById(cat.id)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary text-light-primary font-label text-label-md transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {cat.icon}
              </span>
              {cat.title}
            </button>
          ))}
        </div>
      </section>

      <div className="py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-section">
          {DOWNLOAD_CATEGORIES.map((cat) => {
            const items = itemsList.filter((item) => item.sectionId === cat.id);
            return (
              <ScrollReveal key={cat.id}>
                <section id={cat.id} className="scroll-mt-28 flex flex-col gap-gutter-md">
                  <div className="flex items-start gap-3 border-b border-light-outline-variant pb-3">
                    <span
                      className="material-symbols-outlined text-3xl text-light-secondary shrink-0"
                      aria-hidden="true"
                    >
                      {cat.icon}
                    </span>
                    <div>
                      <h2 className="font-headline text-headline-md text-light-primary">
                        {cat.title}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                    {items.map((doc) => (
                      <article
                        key={doc.id}
                        className="bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2 justify-between"
                      >
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                              {doc.category}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-sm font-label text-[11px] ${
                                doc.status === 'Available' && doc.href
                                  ? 'bg-maritime-accent/10 text-maritime-accent'
                                  : 'bg-[#FFF9E6] text-light-tertiary border border-academy-gold/40'
                              }`}
                            >
                              {doc.status}
                            </span>
                          </div>
                          <h3 className="font-headline text-title-md text-light-primary">
                            {doc.title}
                          </h3>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {doc.description}
                          </p>
                        </div>

                        <div className="pt-2">
                          {doc.status === 'Available' && doc.href ? (
                            <a
                              href={doc.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-light-primary hover:bg-light-primary-container text-white font-label text-label-md transition-colors"
                            >
                              <span
                                className="material-symbols-outlined text-[16px]"
                                aria-hidden="true"
                              >
                                download
                              </span>
                              <span>Open / Download</span>
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-slate-100 text-slate-500 font-label text-label-md border border-slate-200">
                              <span
                                className="material-symbols-outlined text-[16px]"
                                aria-hidden="true"
                              >
                                hourglass_empty
                              </span>
                              Awaiting Official PDF
                            </span>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <PreFooterCta onNavigate={onNavigate} />
    </div>
  );
}

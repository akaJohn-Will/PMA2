import { AcademyImage } from '../components/AcademyImage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { ASSET_INVENTORY, IMAGES, RoutePath, SITE_CONFIG } from '../data/pmaData';

interface AlumniVisitorsPageProps {
  onNavigate: (to: RoutePath) => void;
}

const DIRECTORY_CARDS = [
  {
    id: 'parents',
    kicker: 'PARENTS & FAMILIES',
    kickerClass: 'text-light-tertiary',
    title: 'Family & Cadet Support Information',
    desc: 'Placeholder for verified PMA visiting days, passing-out parade guidance, and parent communication procedures. Confirm current schedules with the Academy office.',
  },
  {
    id: 'alumni',
    kicker: 'ALUMNI NETWORK',
    kickerClass: 'text-light-secondary',
    title: 'Graduates & Maritime Alumni',
    desc: 'Placeholder for verified Pakistan Marine Academy alumni association information (such as MAcOBA) and official alumni updates approved for publication.',
  },
  {
    id: 'visitors',
    kicker: 'KARACHI CAMPUS · CONTACT',
    kickerClass: 'text-light-secondary',
    title: 'Campus Access & Contact Details',
    desc: `${SITE_CONFIG.contact.addressLine1}, ${SITE_CONFIG.contact.addressLine2}. Phone: ${SITE_CONFIG.contact.phone}. Email: ${SITE_CONFIG.contact.email}. ${SITE_CONFIG.contact.hoursNote}`,
  },
];

export function AlumniVisitorsPage({ onNavigate }: AlumniVisitorsPageProps) {
  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Alumni, Parents & Visitors' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero */}
      <section className="relative bg-light-primary text-light-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-academy-gold uppercase tracking-wider">
              Karachi Campus · Community &amp; Visitors
            </span>
            <h1 className="font-headline text-display-md text-light-on-primary text-balance">
              Alumni, Parents &amp; Visitor Guide
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Contact details, visitor reference information, and editable community placeholders
              for families, alumni, and maritime stakeholders reviewing this concept website.
            </p>
          </div>
          <div className="lg:col-span-5 group">
            <div className="overflow-hidden rounded-md border-2 border-academy-gold shadow-lg">
              <AcademyImage
                src={IMAGES.alumniVisitorsHero}
                alt={ASSET_INVENTORY.alumniVisitorsHero.alt}
                slotLabel={ASSET_INVENTORY.alumniVisitorsHero.slotLabel}
                isIllustrative
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Directory & Official Website Banner */}
      <ScrollReveal>
        <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {DIRECTORY_CARDS.map((card) => (
              <article
                key={card.id}
                id={card.id === 'visitors' ? 'visits' : card.id}
                className="scroll-mt-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:border-light-secondary"
              >
                <span className={`font-mono text-label-md ${card.kickerClass}`}>{card.kicker}</span>
                <h2 className="font-headline text-title-lg text-light-primary-container">
                  {card.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{card.desc}</p>
              </article>
            ))}
          </div>

          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-headline-md text-light-primary-container">
                Official PMA Announcements &amp; Downloads
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Always verify active schedules, visitor access rules, and official circulars with
                Pakistan Marine Academy directly at pakistanmarineacademy.edu.pk.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/downloads')}
              className="px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary transition-all duration-300 shrink-0 font-label text-label-lg cursor-pointer whitespace-nowrap"
            >
              View Downloads
            </button>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}

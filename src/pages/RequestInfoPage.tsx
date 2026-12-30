import { FormEvent, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ACADEMIC_PROGRAMS, RoutePath, SITE_CONFIG } from '../data/pmaData';

interface RequestInfoPageProps {
  onNavigate: (to: RoutePath) => void;
}

type PersonaKey = 'cadet' | 'parent' | 'gp3' | 'postsea';

const PERSONAS: Record<PersonaKey, { label: string; title: string; desc: string }> = {
  cadet: {
    label: 'Cadet Applicant',
    title: 'Pathway: Cadet Nautical Science & Marine Engineering',
    desc: 'Review the 8-step Cadet admission sequence and separate PET & Interview selection stage. Confirm exact batch dates and NTS registration details directly from official PMA circulars.',
  },
  parent: {
    label: 'Parent / Family',
    title: 'Pathway: Parents & Families',
    desc: 'Learn about residential cadet houses (verification pending), academic affiliation with NED University, and post-academy training arrangements.',
  },
  gp3: {
    label: 'GP-III Applicant',
    title: 'Pathway: General Purpose-III (Separate Procedure)',
    desc: 'GP-III admissions do NOT automatically follow the Cadet Nautical Science / Marine Engineering NTS sequence. Confirm current GP-III requirements directly with PMA Seamen Training Wing.',
  },
  postsea: {
    label: 'Seafarer / Post-Sea',
    title: 'Pathway: Post-Sea & Professional Courses',
    desc: 'Practicing seafarers inquiring about STCW refresher or competency courses should confirm the active Seamen Training Wing (STW) calendar and fee schedule directly with PMA.',
  },
};

interface SavedInquiry {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  entryYear: string;
  program: string;
  persona: string;
  submittedAt: string;
}

const STORAGE_KEY = 'pma_inquiries_demo_v1';

export function RequestInfoPage({ onNavigate }: RequestInfoPageProps) {
  const [persona, setPersona] = useState<PersonaKey>('cadet');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [entryYear, setEntryYear] = useState('Next Announced Cadet Batch');
  const [program, setProgram] = useState(ACADEMIC_PROGRAMS[0].title);
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);

  const [history, setHistory] = useState<SavedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const record: SavedInquiry = {
      id: `${Date.now()}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      entryYear,
      program,
      persona: PERSONAS[persona].label,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    const next = [record, ...history].slice(0, 5);
    setHistory(next);
    setSubmitted(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setFirstName('');
    setLastName('');
    setEmail('');
  };

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Admissions', to: '/admissions' },
          { label: 'Application Forms & Inquiry' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Pathway Switcher & Official Links */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-display-md text-light-primary-container">
              Application Forms &amp; Inquiry
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Select an applicant category to view tailored guidance and links to official portals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            {(Object.keys(PERSONAS) as PersonaKey[]).map((key) => {
              const active = persona === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPersona(key)}
                  className={`px-gutter-md py-3 rounded-sm border text-left transition-colors duration-state-change font-label text-label-lg cursor-pointer ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary border-light-primary-container'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                  }`}
                >
                  {PERSONAS[key].label}
                </button>
              );
            })}
          </div>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary-container">
              {PERSONAS[persona].title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {PERSONAS[persona].desc}
            </p>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
              <a
                href={SITE_CONFIG.ntsWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-label-md text-light-secondary underline"
              >
                NTS Portal: nts.org.pk
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/admissions/steps')}
                className="text-light-secondary hover:underline font-label text-label-lg cursor-pointer whitespace-nowrap"
              >
                View 8 Steps
              </button>
            </div>
          </article>

          <article className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-lg flex flex-col gap-2">
            <h3 className="font-headline text-title-md text-academy-gold">Official Contacts</h3>
            <p className="font-body text-body-sm text-light-on-primary-container">
              Phone: {SITE_CONFIG.contact.phone}
              <br />
              Email: {SITE_CONFIG.contact.email}
            </p>
            <a
              href={SITE_CONFIG.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-academy-gold-soft hover:text-white underline font-label text-label-md"
            >
              Visit pakistanmarineacademy.edu.pk →
            </a>
          </article>
        </div>

        {/* Right: Demonstration Inquiry Form */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl shadow-sm">
            <div className="mb-gutter-md flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-primary-container">
                Admissions Inquiry Form (Demonstration Only)
              </h2>
              <p className="font-body text-xs text-light-on-surface-variant bg-light-surface-container-low border border-light-outline-variant rounded-sm p-2.5">
                <strong>Concept Demo Notice:</strong> This form does not connect to an official PMA
                server or send emails. Entries are stored temporarily inside your browser for
                presentation review only.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="first-name"
                  className="font-label text-label-md text-light-on-surface"
                >
                  First Name
                </label>
                <input
                  id="first-name"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter first name"
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="last-name"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Last Name
                </label>
                <input
                  id="last-name"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter last name"
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label htmlFor="email" className="font-label text-label-md text-light-on-surface">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="entry-year"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Intended Intake
                </label>
                <select
                  id="entry-year"
                  value={entryYear}
                  onChange={(e) => setEntryYear(e.target.value)}
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                >
                  <option>Next Announced Cadet Batch</option>
                  <option>Upcoming GP-III Cohort (Verify with STW)</option>
                  <option>Post-Sea Course Inquiry</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="program" className="font-label text-label-md text-light-on-surface">
                  Program Interest
                </label>
                <select
                  id="program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30"
                >
                  {ACADEMIC_PROGRAMS.map((p) => (
                    <option key={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                <button
                  type="submit"
                  className="px-gutter-lg py-3 rounded-sm bg-light-primary-container text-light-on-primary hover:bg-light-primary transition-colors duration-state-change font-label text-label-lg cursor-pointer"
                >
                  Save Demo Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about/newsroom')}
                  className="px-gutter-lg py-3 rounded-sm bg-academy-gold text-light-primary hover:bg-academy-gold-soft transition-colors duration-state-change font-label text-label-lg cursor-pointer"
                >
                  View Downloads &amp; Notices
                </button>
              </div>
            </form>

            {submitted && (
              <div
                role="status"
                className="mt-gutter-lg p-gutter-md rounded-sm bg-light-secondary-container text-light-on-secondary-container border border-light-secondary"
              >
                <p className="font-body text-body-md">
                  <strong>Demo Recorded Locally:</strong> Thank you, {submitted.firstName}. This
                  entry ({submitted.entryYear} · {submitted.program}) was saved only in your
                  browser for concept review and was <strong>not</strong> sent to Pakistan Marine
                  Academy.
                </p>
              </div>
            )}
          </div>

          {history.length > 0 && (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-md text-light-primary-container">
                Local Demo Entries
              </h3>
              <ul className="divide-y divide-light-outline-variant">
                {history.map((item) => (
                  <li
                    key={item.id}
                    className="py-2 flex flex-wrap justify-between gap-2 text-body-sm"
                  >
                    <span className="font-body text-light-on-surface">
                      <strong>
                        {item.firstName} {item.lastName}
                      </strong>{' '}
                      · {item.program} · {item.persona}
                    </span>
                    <span className="font-mono text-label-md text-light-secondary tabular-nums">
                      {item.submittedAt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

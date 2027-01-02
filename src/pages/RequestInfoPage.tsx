import { FormEvent, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useSiteData } from '../context/SiteDataContext';
import { InquiryCategory, RoutePath } from '../data/pmaData';
import { sanitizeUrl } from '../lib/firebase';

interface RequestInfoPageProps {
  onNavigate: (to: RoutePath, sectionId?: string) => void;
}

type PersonaKey = 'cadet' | 'parent' | 'gp3' | 'postsea';

const PERSONAS: Record<PersonaKey, { label: string; title: string; desc: string }> = {
  cadet: {
    label: 'Cadet Applicant',
    title: 'Pathway: Cadet Nautical Science & Marine Engineering',
    desc: 'Review the canonical 5-stage overview, 8-step admission sequence, interactive Eligibility Checker, NTS test centres, and PET & Interview standards. Confirm exact batch dates directly from official PMA circulars.',
  },
  parent: {
    label: 'Parent / Family',
    title: 'Pathway: Parents & Families',
    desc: 'Learn about residential cadet houses, academic affiliation with NED University of Engineering & Technology, and shore-based training facilities at Hawksbay Road, Karachi.',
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

const INQUIRY_CATEGORIES: InquiryCategory[] = [
  'Cadet Admissions',
  'GP-III / STW',
  'Post-Sea Courses',
  'General / Campus Visit',
  'Media / Press',
];

export function RequestInfoPage({ onNavigate }: RequestInfoPageProps) {
  const { admissionCycle, siteConfig, submitInquiry } = useSiteData();
  const [persona, setPersona] = useState<PersonaKey>('cadet');

  // Enquiry Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<InquiryCategory>('Cadet Admissions');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const safeApplyUrl = sanitizeUrl(admissionCycle.applicationUrl);
  const safeOfficialUrl =
    sanitizeUrl(siteConfig.officialWebsiteUrl) || 'https://pakistanmarineacademy.edu.pk/';
  const safeNtsUrl = sanitizeUrl(siteConfig.ntsWebsiteUrl) || 'https://www.nts.org.pk/';

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setReferenceId('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (cleanSubject.length < 3) {
      setFormError('Please enter a brief subject (at least 3 characters).');
      return;
    }
    if (cleanMessage.length < 10) {
      setFormError('Please enter your enquiry message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const refId = await submitInquiry({
        name: cleanName,
        email: cleanEmail,
        phone: phone.trim(),
        category,
        subject: cleanSubject,
        message: cleanMessage,
      });
      setReferenceId(refId);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setFormError(
        `Unable to save your enquiry to the database right now. Please try again or email ${siteConfig.email} directly. (${
          err instanceof Error ? err.message : 'Network or permission error'
        })`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Admissions', to: '/admissions' },
          { label: 'Application Status & Enquiries' },
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-section-lg max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Pathway Switcher & Official Contact */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-display-md text-light-primary-container">
              Application Status &amp; Enquiries
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Select an applicant category for guidance or submit an enquiry directly to the
              Academy&apos;s admissions records queue.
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
                  className={`px-gutter-md py-3 rounded-sm border text-left transition-colors font-label text-label-lg cursor-pointer ${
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
                href={safeNtsUrl}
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
            <h3 className="font-headline text-title-lg text-academy-gold">
              Official Academy Contact
            </h3>
            <p className="font-body text-body-sm text-light-on-primary-container">
              {siteConfig.addressLine1}, {siteConfig.addressLine2}
              <br />
              Phone: <span className="font-mono tabular-nums">{siteConfig.phone}</span>
              <br />
              Email:{' '}
              <a href={`mailto:${siteConfig.email}`} className="underline hover:text-white">
                {siteConfig.email}
              </a>
            </p>
            <a
              href={safeOfficialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-academy-gold-soft hover:text-white underline font-label text-label-md pt-1"
            >
              Visit pakistanmarineacademy.edu.pk →
            </a>
          </article>
        </div>

        {/* Right: Portal Status + Real Firestore Public Enquiry Form */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-light-secondary">
                  {admissionCycle.cycleName}
                </span>
                <h2 className="font-headline text-headline-md text-light-primary-container">
                  Online Application Portal Status
                </h2>
              </div>
              <span
                className={`font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-sm ${
                  admissionCycle.applicationStatus === 'OPEN'
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    : admissionCycle.applicationStatus === 'UPCOMING'
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {admissionCycle.applicationStatus}
              </span>
            </div>

            {admissionCycle.applicationStatus === 'OPEN' && safeApplyUrl ? (
              <div className="flex flex-col gap-3">
                <p className="font-body text-body-md text-light-on-surface">
                  Online applications for <strong>{admissionCycle.cycleName}</strong> are currently
                  marked <strong>OPEN</strong>. Proceed to the configured external application
                  portal below:
                </p>
                <a
                  href={safeApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-2 px-6 py-3 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-lg uppercase tracking-wide transition-colors"
                >
                  <span>Open Official Application Portal</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            ) : admissionCycle.applicationStatus === 'OPEN' ? (
              <div className="bg-amber-50 border-l-4 border-amber-600 rounded-sm p-gutter-md flex flex-col gap-2">
                <h3 className="font-headline text-title-md text-amber-950">
                  Online Application Portal URL Not Yet Configured
                </h3>
                <p className="font-body text-body-sm text-amber-900">
                  Admissions are marked <strong>OPEN</strong> for {admissionCycle.cycleName}, but an
                  official external application URL has not yet been configured by the administrator.
                  No application can be submitted on this page. Check{' '}
                  <a
                    href={safeOfficialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold"
                  >
                    pakistanmarineacademy.edu.pk
                  </a>{' '}
                  or{' '}
                  <a
                    href={safeNtsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold"
                  >
                    nts.org.pk
                  </a>{' '}
                  for official submission instructions.
                </p>
              </div>
            ) : admissionCycle.applicationStatus === 'UPCOMING' ? (
              <div className="bg-light-surface-container-low border-l-4 border-academy-gold rounded-sm p-gutter-md">
                <h3 className="font-headline text-title-md text-light-primary-container">
                  Admission Opening Soon
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  The next cycle ({admissionCycle.cycleName}) is currently marked{' '}
                  <strong>UPCOMING</strong>. Review eligibility and test centre details ahead of the
                  official advertisement.
                </p>
              </div>
            ) : (
              <div className="bg-slate-100 border-l-4 border-slate-400 rounded-sm p-gutter-md">
                <h3 className="font-headline text-title-md text-slate-800">
                  Applications Currently Closed
                </h3>
                <p className="font-body text-body-sm text-slate-700 mt-1">
                  Applications for {admissionCycle.cycleName} are currently marked{' '}
                  <strong>CLOSED</strong>. Check Downloads and official PMA circulars for upcoming
                  announcements.
                </p>
              </div>
            )}
          </div>

          {/* Public Enquiry Form -> Firestore `inquiries` collection */}
          <div
            id="enquiry-form"
            className="bg-white border border-light-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md"
          >
            <div className="border-b border-light-outline-variant pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-maritime-accent">
                Direct Record Submission · Not an Application
              </span>
              <h2 className="font-headline text-headline-md text-light-primary-container">
                Send an Enquiry
              </h2>
              <p className="font-body text-xs text-slate-600 mt-1">
                Enquiries are stored securely in the Academy&apos;s administration queue for review.
                Automated email notifications are not enabled in this deployment.
              </p>
            </div>

            {referenceId && (
              <div
                role="status"
                className="bg-emerald-50 border border-emerald-400 rounded-sm p-4 text-sm text-emerald-950 font-body flex flex-col gap-1"
              >
                <strong className="font-headline text-base">Enquiry Saved Successfully</strong>
                <p>
                  Your enquiry has been recorded in our Firestore administration queue with
                  reference ID: <span className="font-mono font-semibold">{referenceId}</span>.
                </p>
                <p className="text-xs text-emerald-900">
                  Note: No automated confirmation email was sent because email delivery (Cloud
                  Functions / SMTP) is not configured in this preview. For urgent matters, please
                  contact <span className="font-mono">{siteConfig.email}</span>.
                </p>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="bg-rose-50 border border-rose-400 rounded-sm p-3.5 text-sm text-rose-950 font-body"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleInquirySubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="inq-name" className="font-label text-xs text-light-primary">
                  Full Name *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-sm border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
                  placeholder="Your full name"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="inq-email" className="font-label text-xs text-light-primary">
                  Email Address *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-sm border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
                  placeholder="you@example.com"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="inq-phone" className="font-label text-xs text-light-primary">
                  Phone Number (optional)
                </label>
                <input
                  id="inq-phone"
                  type="tel"
                  maxLength={40}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-sm border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
                  placeholder="+92 3XX XXXXXXX"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="inq-cat" className="font-label text-xs text-light-primary">
                  Category *
                </label>
                <select
                  id="inq-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as InquiryCategory)}
                  className="rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
                >
                  {INQUIRY_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="inq-subject" className="font-label text-xs text-light-primary">
                  Subject *
                </label>
                <input
                  id="inq-subject"
                  type="text"
                  required
                  maxLength={180}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="rounded-sm border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
                  placeholder="e.g. Question about 65th Batch eligibility"
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="inq-message" className="font-label text-xs text-light-primary">
                  Message *
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  required
                  maxLength={2500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="rounded-sm border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#0B2D63] focus:ring-2 focus:ring-[#0B2D63]/20"
                  placeholder="Write your question clearly (minimum 10 characters)..."
                />
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover disabled:opacity-60 text-white font-label text-label-md uppercase tracking-wide rounded-sm cursor-pointer transition-colors"
                >
                  {submitting ? 'Submitting…' : 'Submit Enquiry'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/admissions', 'eligibility-checker')}
                  className="px-4 py-2.5 border border-light-primary-container text-light-primary-container hover:bg-light-surface-container font-label text-label-md rounded-sm cursor-pointer transition-colors"
                >
                  Open Eligibility Checker
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

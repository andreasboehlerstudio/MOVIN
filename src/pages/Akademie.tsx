import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, BookOpen, CalendarDays, CheckCircle2, ChevronDown, Clock3, GraduationCap, List, MapPin, Search, X } from 'lucide-react';
import SEO from '../components/seo/SEO';
import Logo from '../components/common/Logo';
import { AcademyInformation, AcademyPractice, academyCoursePrices } from '../features/academy/AcademySections';
import AcademyInstagram from '../features/academy/AcademyInstagram';
import { academyInquiryEnabled } from '../features/academy/preview';
import TurnstileWidget from '../components/security/TurnstileWidget';
import programme from '../features/academy/akademie-data.json';

type Course = (typeof programme.courses)[number];
type InquiryForm = { kind: 'interest'; course?: Course } | { kind: 'inhouse' };
type AcademyOverlay = InquiryForm | { kind: 'course'; course: Course };
type CatalogueView = 'catalogue' | 'calendar';

const heroImage = '/images/akademie/fortbildung-seminar.webp';
const monthLabel = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const localDate = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function courseDate(course: Course) {
  const start = new Date(course.startDate);
  const end = new Date(course.endDate);
  return course.startDate === course.endDate ? localDate.format(start) : localDate.formatRange(start, end);
}

function CourseCard({ course, onDetails }: { course: Course; onDetails: (course: Course) => void }) {
  return (
    <article id={'modul-' + course.id.replace('.', '-')} className="card-base flex min-w-0 scroll-mt-36 flex-col p-4 [overflow-wrap:anywhere] sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-secondary dark:text-white">Modul {course.id}</span>
        <span className="flex items-center gap-1"><Clock3 className="h-4 w-4" aria-hidden="true" />{course.durationDays === 1 ? '1 Tag' : '2 Tage'}</span>
      </div>
      <h4 className="mb-3 hyphens-auto text-xl font-bold">{course.title}</h4>
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-secondary dark:text-white">
        <time dateTime={course.startDate} className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{courseDate(course)}</time>
        <span>{academyCoursePrices[course.durationDays - 1].standard} regulär</span>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
        <strong className="text-secondary dark:text-white">Am Montag danach</strong>{' '}{course.practicalOutcome}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {course.id === '5.3' ? 'Fortbildungspunkte in Prüfung' : course.points + ' Fortbildungspunkte vorgesehen'}
        </span>
        <button type="button" className="inline-flex min-h-11 items-center gap-1.5 text-left text-sm font-bold text-secondary underline underline-offset-2 hover:text-primary dark:text-white" onClick={() => onDetails(course)}>
          Kursdetails ansehen <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function AcademyDialog({ title, closeLabel, onClose, children }: {
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto max-h-[90dvh] w-[92%] max-w-lg overflow-y-auto rounded-3xl border border-border bg-white p-4 text-slate-700 shadow-2xl [overflow-wrap:anywhere] backdrop:bg-[#0a0f4d]/65 sm:p-8 dark:bg-[#0d122b] dark:text-slate-100"
    >
      <div className="mb-4 flex items-start justify-between gap-2 sm:gap-4">
        <h2 id={titleId} className="min-w-0 hyphens-auto text-xl sm:text-2xl">{title}</h2>
        <button type="button" aria-label={closeLabel} onClick={() => dialog.current?.close()} className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-full bg-light text-secondary hover:bg-primary/10 dark:text-white">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function CourseDetails({ course, onInterest, onClose }: {
  course: Course;
  onInterest: (course: Course) => void;
  onClose: () => void;
}) {
  const price = academyCoursePrices[course.durationDays - 1];
  const schedule = course.durationDays === 1 ? programme.schedules.oneDay : programme.schedules.twoDay;

  return (
    <AcademyDialog title={course.title} closeLabel="Kursdetails schließen" onClose={onClose}>
      <p className="mb-4 text-sm font-bold text-secondary dark:text-white">Modul {course.id} · {price.subtitle}</p>
      <p className="mb-4 text-sm">{course.topic.replace(/^\d+\.\d+\s*/, '')}</p>
      <dl className="space-y-4 text-sm">
        <div>
          <dt className="font-bold text-secondary dark:text-white">Inhalte</dt>
          <dd className="mt-1">{course.summary}</dd>
        </div>
        <div>
          <dt className="font-bold text-secondary dark:text-white">Geplanter Termin</dt>
          <dd className="mt-1">{courseDate(course)} in Freiburg im Breisgau</dd>
          {schedule.map(({ weekday, start, end }) => <dd key={weekday}>{weekday}, {start} bis {end} Uhr</dd>)}
        </div>
        <div>
          <dt className="font-bold text-secondary dark:text-white">Vorgesehene Konditionen</dt>
          <dd className="mt-1">{price.standard} regulär</dd>
          {price.options.map(([label, amount]) => <dd key={label}>{label} · {amount}</dd>)}
          <dd className="mt-1">{course.id === '5.3' ? 'Fortbildungspunkte in Prüfung' : course.points + ' Fortbildungspunkte vorbehaltlich der Anerkennung'}</dd>
        </div>
        <div>
          <dt className="font-bold text-secondary dark:text-white">Quellen und Literatur</dt>
          <dd className="mt-1">{course.references}</dd>
        </div>
      </dl>
      <p className="my-5 rounded-2xl bg-primary/10 p-4 text-sm">
        <strong className="text-secondary dark:text-white">Am Montag danach</strong>{' '}{course.practicalOutcome}
      </p>
      <button type="button" className="btn-secondary w-full" onClick={() => onInterest(course)}>Interesse vormerken</button>
    </AcademyDialog>
  );
}

function AcademyInquiryForm({ form, onClose }: { form: InquiryForm; onClose: () => void }) {
  const inhouse = form.kind === 'inhouse';
  const initialCourse = form.kind === 'interest' ? form.course : undefined;
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourse?.id ?? '');
  const course = programme.courses.find((item) => item.id === selectedCourseId);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);
  const formStartedAt = useRef(Date.now());

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!academyInquiryEnabled) {
      setSubmitted(true);
      return;
    }
    if (isSubmitting) return;
    if (!turnstileToken) {
      setSubmitError('Bitte warte kurz, bis die Sicherheitsprüfung abgeschlossen ist.');
      return;
    }

    const values = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/send-academy.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: form.kind,
          name: values.get('name'),
          email: values.get('email'),
          courseId: course?.id ?? '',
          courseTitle: course?.title ?? '',
          courseDate: course ? courseDate(course) : '',
          message: values.get('message') ?? '',
          privacyAccepted: values.get('privacyAccepted') === 'on',
          _website: values.get('_website') ?? '',
          turnstileToken,
          _formElapsedMs: Date.now() - formStartedAt.current,
        }),
      });

      if (!response.ok) {
        const messages: Record<number, string> = {
          403: 'Die Sicherheitsprüfung ist fehlgeschlagen. Bitte versuche es erneut.',
          409: 'Diese Anfrage wurde bereits übermittelt.',
          429: 'Es wurden zu viele Anfragen gesendet. Bitte warte einige Minuten.',
        };
        throw new Error(messages[response.status] ?? 'Deine Anfrage konnte gerade nicht gesendet werden. Bitte versuche es später erneut.');
      }
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Deine Anfrage konnte gerade nicht gesendet werden.');
      setTurnstileToken('');
      setTurnstileKey((key) => key + 1);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AcademyDialog title={inhouse ? 'Inhouse anfragen' : 'Interesse vormerken'} closeLabel="Formular schließen" onClose={onClose}>
      {submitted ? (
        <div className="rounded-2xl bg-primary/10 p-5" role="status">
          <CheckCircle2 className="mb-2 h-6 w-6 text-primary" aria-hidden="true" />
          <p className="font-bold text-secondary dark:text-white">{academyInquiryEnabled ? 'Vielen Dank für deine Anfrage!' : 'Test erfolgreich.'}</p>
          <p className="mt-1 text-sm">
            {academyInquiryEnabled ? 'Das Akademie-Team erhält deine Anfrage und meldet sich per E-Mail bei dir.' : 'In der Vorschau wurde der E-Mail-Versand simuliert. Deine Angaben wurden nicht versendet.'}
          </p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm">
            {inhouse
              ? 'Beschreibe kurz, wofür sich dein Team interessiert. Die Akademie meldet sich per E-Mail bei dir.'
              : 'Merke dein Interesse an einer Fortbildung unverbindlich vor. Die Akademie meldet sich per E-Mail bei dir.'}
          </p>
          {!academyInquiryEnabled && (
            <p className="mb-4 rounded-xl bg-primary/10 p-3 text-xs font-medium text-secondary dark:text-white">
              Vorschau des Formulars. Verwende zum Testen bitte Beispieldaten. Der E-Mail-Versand wird simuliert.
            </p>
          )}
          <form onSubmit={submitInquiry} className="space-y-4">
            {!inhouse && !initialCourse && (
              <label className="block min-w-0 text-sm font-semibold">
                Gewünschtes Modul (optional)
                <select
                  className="mt-1 min-h-11 w-full min-w-0 rounded-xl border border-border bg-light px-3 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-primary"
                  value={selectedCourseId}
                  onChange={(event) => setSelectedCourseId(event.target.value)}
                >
                  <option value="">Allgemeines Interesse</option>
                  {programme.courses.map((item) => (
                    <option key={item.id} value={item.id}>Modul {item.id} · {item.title}</option>
                  ))}
                </select>
              </label>
            )}
            {course && (
              <p className="rounded-2xl bg-primary/10 p-3 text-sm font-semibold text-secondary dark:text-white">
                Modul {course.id} · {course.title}<br />{courseDate(course)}
              </p>
            )}
            <label className="block text-sm font-semibold">
              {inhouse ? 'Praxis oder Einrichtung' : 'Name'}
              <input name="name" autoComplete={academyInquiryEnabled ? 'name' : 'off'} maxLength={160} required className="mt-1 w-full rounded-xl border border-border bg-light px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-primary" />
            </label>
            <label className="block text-sm font-semibold">
              E-Mail-Adresse
              <input name="email" type="email" autoComplete={academyInquiryEnabled ? 'email' : 'off'} maxLength={254} required className="mt-1 w-full rounded-xl border border-border bg-light px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-primary" />
            </label>
            {inhouse && (
              <label className="block text-sm font-semibold">
                Wofür interessiert sich dein Team?
                <textarea name="message" rows={3} maxLength={2000} className="mt-1 w-full rounded-xl border border-border bg-light px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-primary" />
              </label>
            )}
            <div className="hidden" aria-hidden="true">
              <input name="_website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="flex items-start gap-2 text-sm">
              <input id="academy-privacy" name="privacyAccepted" type="checkbox" required className="mt-1 size-4 shrink-0 accent-primary" />
              <label htmlFor="academy-privacy">
                Ich habe die <a href="/datenschutz/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu.
              </label>
            </div>
            {academyInquiryEnabled && <TurnstileWidget key={turnstileKey} action="academy" size="compact" onTokenChange={setTurnstileToken} />}
            {submitError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>}
            <button type="submit" className="btn-secondary w-full disabled:cursor-not-allowed disabled:opacity-70" disabled={isSubmitting || (academyInquiryEnabled && !turnstileToken)}>
              {isSubmitting ? 'Wird gesendet …' : academyInquiryEnabled ? (inhouse ? 'Anfrage senden' : 'Interesse vormerken') : 'Test abschließen'}
            </button>
          </form>
        </>
      )}
    </AcademyDialog>
  );
}

const filterClass = 'mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-secondary focus-visible:outline-2 focus-visible:outline-primary dark:border-slate-600 dark:bg-slate-900 dark:text-white';
const emptyFilters = { chapter: '', year: '', duration: '', query: '' };

function chapterIdForHash(hash: string) {
  const targetId = hash.slice(1);
  return programme.chapters.find((item) =>
    targetId === 'academy-chapter-' + item.id ||
    targetId.startsWith('modul-' + item.id + '-')
  )?.id;
}

export default function Akademie() {
  const [filters, setFilters] = useState(emptyFilters);
  const { chapter, year, duration, query } = filters;
  const [expandedChapters, setExpandedChapters] = useState<string[]>(() => {
    const chapterId = chapterIdForHash(window.location.hash);
    return chapterId ? [chapterId] : [];
  });
  const [view, setView] = useState<CatalogueView>(() => window.location.hash === '#termine' ? 'calendar' : 'catalogue');
  const [overlay, setOverlay] = useState<AcademyOverlay | null>(null);

  useEffect(() => {
    let scrollFrame = 0;

    function scrollToHash() {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }

    function syncView() {
      const hash = window.location.hash;
      if (hash === '#programm') setView('catalogue');
      if (hash === '#termine') setView('calendar');

      const chapterId = chapterIdForHash(hash);
      if (chapterId) {
        setFilters(emptyFilters);
        setView('catalogue');
        setExpandedChapters((current) => current.includes(chapterId) ? current : [...current, chapterId]);
        cancelAnimationFrame(scrollFrame);
        scrollFrame = requestAnimationFrame(scrollToHash);
      }
    }

    scrollToHash();
    window.addEventListener('hashchange', syncView);
    return () => {
      window.removeEventListener('hashchange', syncView);
      cancelAnimationFrame(scrollFrame);
    };
  }, []);

  const showInterest = (course?: Course) => setOverlay({ kind: 'interest', course });
  const showInhouse = () => setOverlay({ kind: 'inhouse' });
  const showDetails = (course: Course) => setOverlay({ kind: 'course', course });
  const closeOverlay = () => setOverlay(null);

  const search = query.trim().toLocaleLowerCase('de');
  const courses = programme.courses.filter((course) =>
    (!chapter || course.chapterId === chapter) &&
    (!year || course.programYear.toString() === year) &&
    (!duration || course.durationDays.toString() === duration) &&
    (!search || [course.id, course.title, course.summary, course.practicalOutcome].join(' ').toLocaleLowerCase('de').includes(search))
  );
  const chaptersWithCourses = programme.chapters
    .map((item) => ({
      ...item,
      courses: courses.filter((course) => course.chapterId === item.id),
    }))
    .filter((item) => item.courses.length > 0);
  const allChaptersExpanded = chaptersWithCourses.every((item) => expandedChapters.includes(item.id));
  const hasFilters = Boolean(chapter || year || duration || search);
  const coursesByMonth = new Map<string, Course[]>();
  for (const course of [...courses].sort((a, b) => a.startDate.localeCompare(b.startDate))) {
    const month = course.startDate.slice(0, 7);
    const monthCourses = coursesByMonth.get(month) ?? [];
    monthCourses.push(course);
    coursesByMonth.set(month, monthCourses);
  }

  function updateFilters(changes: Partial<typeof emptyFilters>) {
    const nextFilters = { ...filters, ...changes };
    setFilters(nextFilters);
    const hasActiveFilters = Boolean(nextFilters.chapter || nextFilters.year || nextFilters.duration || nextFilters.query.trim());
    setExpandedChapters(hasActiveFilters ? programme.chapters.map((item) => item.id) : []);
  }

  function resetFilters() {
    setFilters(emptyFilters);
    setExpandedChapters([]);
  }

  function toggleChapter(chapterId: string) {
    setExpandedChapters((current) => current.includes(chapterId)
      ? current.filter((id) => id !== chapterId)
      : [...current, chapterId]);
  }

  function toggleAllChapters() {
    setExpandedChapters(allChaptersExpanded ? [] : chaptersWithCourses.map((item) => item.id));
  }

  return (
    <>
      <SEO
        title="MOVIN Akademie | Fortbildungen für Physiotherapie in Freiburg"
        description={programme.totals.courses + " einzeln buchbare Fortbildungsmodule in Freiburg. Programm, Termine und Inhouse-Angebote der MOVIN Akademie."}
        canonical={window.location.origin + '/akademie/'}
        appendSiteName={false}
        noindex
        preloadImage={heroImage}
      />
      <section className="overflow-hidden border-b border-border bg-light">
        <div className="container-custom grid items-center gap-8 pb-12 pt-9 sm:gap-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-18 xl:gap-16">
          <div className="min-w-0 pb-1">
            <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-bold text-secondary dark:text-white">
              <span className="inline-flex items-center gap-2"><GraduationCap className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />MOVIN Akademie</span>
              <span className="rounded-full border border-current/20 px-2.5 py-0.5 text-xs">Vorschau</span>
            </p>
            <h1 className="max-w-[16ch] text-[clamp(2rem,4.35vw,4.5rem)] leading-[1.04] text-balance">Fortbildungen für Physiotherapie <span className="text-gradient-teal-mint">in Freiburg</span></h1>
            <p className="mt-5 max-w-[53ch] text-base leading-relaxed text-slate-700 md:text-lg dark:text-slate-200">
              Lerne, wie du Gespräche gezielter führst, Patient:innen aktiv einbindest und Behandlungsergebnisse im Praxisalltag dokumentierst.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-primary gap-2 px-5 sm:px-7" href="#programm" onClick={() => setView('catalogue')}>Kursprogramm ansehen <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
              <a className="btn-outline gap-2 px-5 sm:px-7" href="#heft"><BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" /> Programmheft blättern</a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />Geplanter Start im September 2027</li>
              <li className="flex items-center gap-1.5"><MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />Freiburg im Breisgau</li>
            </ul>
          </div>
          <div className="relative min-w-0">
            <div className="absolute -bottom-2 -right-2 top-7 left-7 rounded-[2rem] bg-gradient-teal-mint opacity-45 sm:-bottom-3 sm:-right-3" aria-hidden="true" />
            <figure className="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-white shadow-xl dark:bg-[#0d122b]">
              <img src={heroImage} alt="Kleine Seminargruppe bei einer physiotherapeutischen Fortbildung" className="aspect-[16/9] w-full object-cover object-center lg:aspect-[4/3]" fetchPriority="high" />
              <figcaption className="border-t border-border">
                <p className="px-4 pt-2 text-xs text-slate-500 sm:px-6 dark:text-slate-400">Symbolbild (KI-generiert)</p>
                <div className="grid grid-cols-2 divide-x divide-border">
                <div className="px-4 py-3 sm:px-6"><strong className="block font-heading text-2xl leading-tight text-secondary dark:text-white">{programme.totals.courses} Module</strong><span className="text-xs font-medium">Einzeln buchbar</span></div>
                <div className="px-4 py-3 sm:px-6"><strong className="block font-heading text-2xl leading-tight text-secondary dark:text-white">5 Kapitel</strong><span className="text-xs font-medium">In zwei Programmjahren</span></div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <nav aria-label="Auf dieser Akademieseite" className="sticky top-[65px] z-40 border-y border-border bg-white shadow-sm md:top-[73px] dark:bg-[#0d122b]">
        <div className="container-custom flex items-center gap-x-4 overflow-x-auto py-1 sm:gap-x-6 [scrollbar-width:thin]">
          {[
            ['programm', 'Kursprogramm'], ['preise', 'Preise'], ['heft', 'Programmheft'],
            ['termine', 'Termine'], ['film', 'Video'], ['praxis', 'Praxisnutzen'],
            ['inhouse', 'Inhouse'], ['ansatz', 'Unser Ansatz'], ['faq', 'FAQ'],
          ].map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              onClick={id === 'programm' ? () => setView('catalogue') : id === 'termine' ? () => setView('calendar') : undefined}
              className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm font-semibold text-secondary hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:text-white dark:hover:text-primary-light"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <AcademyPractice />

      <section id="programm" className="scroll-mt-36 border-y border-border bg-light py-14 md:py-20" aria-labelledby="academy-programme-title">
        <div className="container-custom">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <h2 id="academy-programme-title">Kursprogramm</h2>
              <p className="mt-2">Wähle die Themen, die zu deinem Praxisalltag passen. Termine und Fortbildungspunkte sind vorläufig.</p>
            </div>
            <button type="button" className="btn-primary px-5 py-2.5" onClick={() => showInterest()}>Interesse vormerken</button>
          </div>
          <div className="mb-5 grid gap-2 sm:grid-cols-2">
            {programme.programYears.map((item) => (
              <div key={item.id} className="card-base px-4 py-3 text-sm">
                <strong className="text-secondary dark:text-white">Programmjahr {item.id} · {item.courseCount} Module</strong>
                <p className="mt-1">{monthLabel.format(new Date(item.startMonth + '-01'))} bis {monthLabel.format(new Date(item.endMonth + '-01'))}</p>
              </div>
            ))}
          </div>
          <div id="termine" className="mb-4 scroll-mt-36">
            <div aria-label="Programmansicht" role="group" className="inline-flex gap-1 rounded-full border border-border bg-white p-1 dark:bg-[#0d122b]">
              {([
                ['catalogue', 'Kurse', List],
                ['calendar', 'Termine', CalendarDays],
              ] as const).map(([id, label, Icon]) => (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}
                  className={'flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-bold ' + (view === id ? 'bg-[#0a0f4d] text-white dark:bg-primary dark:text-[#0a0f4d]' : 'text-secondary hover:bg-light dark:text-white')}>
                  <Icon className="h-4 w-4" aria-hidden="true" />{label}
                </button>
              ))}
            </div>
          </div>
          <div aria-label="Kapitel filtern" role="group" className="mb-4 flex flex-wrap gap-2">
            {[{ id: '', title: 'Alle Kapitel' }, ...programme.chapters].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={chapter === item.id}
                onClick={() => updateFilters({ chapter: item.id })}
                className={'min-h-11 rounded-full border px-4 text-sm font-semibold ' + (chapter === item.id
                  ? 'border-primary bg-primary/10 text-secondary dark:text-white'
                  : 'border-border bg-white text-secondary hover:border-primary dark:bg-[#0d122b] dark:text-white')}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="card-base mb-4 grid gap-3 p-4 sm:grid-cols-[1.5fr_1fr_0.85fr] lg:p-5" aria-label="Kursfilter">
            <label className="block min-w-0 text-sm font-bold text-secondary dark:text-white">
              Module suchen
              <span className="relative block">
                <Search className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 text-slate-500" aria-hidden="true" />
                <input type="search" className={filterClass + ' pl-9'} placeholder="z. B. Gesprächsführung" value={query} onChange={(event) => updateFilters({ query: event.target.value })} />
              </span>
            </label>
            <label className="block min-w-0 text-sm font-bold text-secondary dark:text-white">
              Programmjahr
              <select className={filterClass} value={year} onChange={(event) => updateFilters({ year: event.target.value })}>
                <option value="">Alle Jahre</option>
                {programme.programYears.map((item) => <option key={item.id} value={item.id}>{item.label} · {item.courseCount} Module</option>)}
              </select>
            </label>
            <label className="block min-w-0 text-sm font-bold text-secondary dark:text-white">
              Dauer
              <select className={filterClass} value={duration} onChange={(event) => updateFilters({ duration: event.target.value })}>
                <option value="">Alle Formate</option>
                <option value="1">1 Tag</option>
                <option value="2">2 Tage</option>
              </select>
            </label>
          </div>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200" aria-live="polite">{courses.length} {courses.length === 1 ? 'Modul' : 'Module'}</p>
              {hasFilters && <button type="button" className="min-h-11 px-2 text-sm font-semibold text-secondary underline hover:text-primary dark:text-white" onClick={resetFilters}>Filter zurücksetzen</button>}
            </div>
            {view === 'catalogue' && chaptersWithCourses.length > 0 && (
              <button type="button" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary hover:text-primary dark:text-white" onClick={toggleAllChapters}>
                {allChaptersExpanded ? 'Alle Kapitel schließen' : 'Alle Kapitel öffnen'}
                <ChevronDown className={'size-4 transition-transform ' + (allChaptersExpanded ? 'rotate-180' : '')} aria-hidden="true" />
              </button>
            )}
          </div>
          {courses.length === 0 ? (
            <div className="card-base p-6"><p>Zu diesen Filtern gibt es keine Module. Ändere die Auswahl oder setze die Filter zurück.</p></div>
          ) : view === 'catalogue' ? (
            <div className="space-y-3 sm:space-y-4">
              {chaptersWithCourses.map((item) => {
                const isExpanded = expandedChapters.includes(item.id);
                const headingId = 'academy-chapter-' + item.id;
                const panelId = 'academy-chapter-panel-' + item.id;
                return (
                  <section key={item.id} className="card-base scroll-mt-36" aria-labelledby={headingId}>
                    <h3 id={headingId} className="scroll-mt-36">
                      <button
                        type="button"
                        className="flex w-full items-start gap-3 p-4 text-left text-secondary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:items-center sm:p-5 dark:text-white"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => toggleChapter(item.id)}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-xl">{item.title}</span>
                          <span className="mt-1 block text-sm font-medium sm:text-base">{item.subtitle}</span>
                        </span>
                        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold sm:text-sm">
                          {item.courses.length} {item.courses.length === 1 ? 'Modul' : 'Module'}
                        </span>
                        <ChevronDown aria-hidden="true" className={'mt-1 size-5 shrink-0 text-primary transition-transform sm:mt-0 ' + (isExpanded ? 'rotate-180' : '')} />
                      </button>
                    </h3>
                    <p className="px-4 pt-1 pb-4 text-sm text-slate-600 sm:px-5 sm:text-base dark:text-slate-300">{item.description}</p>
                    <div id={panelId} hidden={!isExpanded} className="border-t border-border bg-light p-3 sm:p-4">
                      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                        {item.courses.map((course) => <CourseCard key={course.id} course={course} onDetails={showDetails} />)}
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {[...coursesByMonth].map(([month, monthCourses]) => (
                <section key={month} className="card-base min-w-0 p-4 sm:p-6">
                  <h3 className="mb-2 text-xl">{new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(month + '-01'))}</h3>
                  <ul className="divide-y divide-border">
                    {monthCourses.map((course) => (
                      <li key={course.id}>
                        <button type="button" className="flex w-full items-center justify-between gap-3 rounded-lg px-1 py-3 text-left hover:bg-primary/10" onClick={() => showDetails(course)}>
                          <span className="min-w-0">
                            <time dateTime={course.startDate} className="block text-xs font-semibold text-secondary dark:text-white">{courseDate(course)} · Modul {course.id}</time>
                            <span className="block hyphens-auto text-sm font-bold text-secondary [overflow-wrap:anywhere] dark:text-white">{course.title}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <AcademyInformation onInhouse={showInhouse} />

      <AcademyInstagram />

      <section id="akademie-cta" aria-labelledby="academy-cta-title" className="cta-footer-gradient scroll-mt-36 py-16 text-center text-white md:py-20">
        <div className="container-custom max-w-3xl">
          <div className="mb-6 flex justify-center">
            <Logo className="h-12 w-auto" variant="white" />
          </div>
          <h2 id="academy-cta-title" className="mb-4 text-white">Bereit für deine nächste Fortbildung?</h2>
          <p className="mx-auto mb-8 max-w-xl text-white/90">
            Wähle ein Modul für deinen Praxisalltag oder plane eine Inhouse-Fortbildung für dein Team.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            <button type="button" className="btn-cta-cheetah w-full rounded-full px-8 py-4 sm:w-auto" onClick={() => showInterest()}>
              <span>Interesse vormerken</span>
            </button>
            <button type="button" className="min-h-11 px-4 font-bold text-white underline underline-offset-4 hover:text-primary-light" onClick={showInhouse}>
              Inhouse anfragen
            </button>
          </div>
        </div>
      </section>
      {overlay?.kind === 'course' ? (
        <CourseDetails course={overlay.course} onInterest={showInterest} onClose={closeOverlay} />
      ) : overlay && (
        <AcademyInquiryForm form={overlay} onClose={closeOverlay} />
      )}
    </>
  );
}

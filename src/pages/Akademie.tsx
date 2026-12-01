import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, CalendarDays, CheckCircle2, ChevronDown, Clock3, GraduationCap, List, MapPin, Search, X } from 'lucide-react';
import SEO from '../components/seo/SEO';
import { AcademyInformation, AcademyPractice } from '../features/academy/AcademySections';
import programme from '../features/academy/akademie-data.json';
import bookletUrl from '../features/academy/movin-akademie-programmheft.pdf?url';
import bookletCoverUrl from '../features/academy/movin-akademie-programmheft-cover.jpg?url';

type Course = (typeof programme.courses)[number];
type PreviewForm = { kind: 'interest'; course?: Course } | { kind: 'inhouse' };

const heroImage = '/images/ueber-uns/salutogenese-movin.jpg';
const localDate = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function courseDate(course: Course) {
  const start = new Date(course.startDate);
  const end = new Date(course.endDate);
  return course.startDate === course.endDate ? localDate.format(start) : localDate.formatRange(start, end);
}

function CourseCard({ course, onInterest }: { course: Course; onInterest: (course: Course) => void }) {
  return (
    <article id={'modul-' + course.id.replace('.', '-')} className="card-base flex min-w-0 scroll-mt-30 flex-col p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
        <span className="rounded-full bg-mint px-2.5 py-0.5 text-[#08676a] dark:text-primary-light">Modul {course.id}</span>
        <span className="flex items-center gap-1"><Clock3 className="h-4 w-4" aria-hidden="true" />{course.durationDays === 1 ? '1 Tag' : '2 Tage'}</span>
      </div>
      <h4 className="mb-3 text-xl font-bold">{course.title}</h4>
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-secondary dark:text-white">
        <time dateTime={course.startDate} className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 shrink-0 text-[#087a80] dark:text-primary" aria-hidden="true" />{courseDate(course)}</time>
        <span>{course.durationDays === 1 ? '295 €' : '545 €'} regulär</span>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
        <strong className="text-secondary dark:text-white">Am Montag danach</strong>{' '}{course.practicalOutcome}
      </p>
      <details className="group mt-auto border-t border-border py-3">
        <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold text-secondary dark:text-white [&::-webkit-details-marker]:hidden">
          Kursdetails <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="space-y-2 pb-2">
          <p className="text-sm font-bold">{course.topic.replace(/^\d+\.\d+\s*/, '')}</p>
          <p className="text-sm">{course.summary}</p>
          <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Quellen und Literatur</strong> · {course.references}</p>
        </div>
      </details>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {course.points === 0 ? 'Ohne Fortbildungspunkte geplant' : course.points + ' Fortbildungspunkte vorgesehen'}
        </span>
        <button type="button" className="inline-flex min-h-11 items-center gap-1.5 text-left text-sm font-bold text-[#08747a] hover:underline dark:text-primary-light" onClick={() => onInterest(course)}>
          Interesse vormerken <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function AcademyPreviewForm({ form, onClose }: { form: PreviewForm; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const inhouse = form.kind === 'inhouse';
  const course = form.kind === 'interest' ? form.course : undefined;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="academy-form-title"
      className="m-auto max-h-[90dvh] w-[92%] max-w-lg overflow-y-auto rounded-3xl border border-border bg-white p-5 text-slate-700 shadow-2xl backdrop:bg-[#0a0f4d]/65 sm:p-8 dark:bg-[#0d122b] dark:text-slate-100"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 id="academy-form-title" className="text-2xl">{inhouse ? 'Inhouse anfragen' : 'Interesse vormerken'}</h2>
        <button type="button" aria-label="Formular schließen" onClick={() => dialog.current?.close()} className="grid min-h-10 min-w-10 shrink-0 place-items-center rounded-full bg-light text-secondary hover:bg-mint dark:text-white">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      {submitted ? (
        <div className="rounded-2xl bg-mint p-5" role="status">
          <CheckCircle2 className="mb-2 h-6 w-6 text-[#08676a] dark:text-primary-light" aria-hidden="true" />
          <p className="font-bold text-secondary dark:text-white">Test erfolgreich.</p>
          <p className="mt-1 text-sm">Die Vorschau hat keine Daten gespeichert oder versendet.</p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm">Vorschau des Formulars. Verwende zum Testen bitte Beispieldaten.</p>
          {course && (
            <p className="mb-4 rounded-2xl bg-mint p-3 text-sm font-semibold text-secondary dark:text-white">
              Modul {course.id} · {course.title}<br />{courseDate(course)}
            </p>
          )}
          <form onSubmit={submitDemo} className="space-y-4">
            <label className="block text-sm font-semibold">
              {inhouse ? 'Praxis oder Einrichtung' : 'Name'}
              <input autoComplete="off" required className="mt-1 w-full rounded-xl border border-border bg-light px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-primary" />
            </label>
            <label className="block text-sm font-semibold">
              E-Mail-Adresse
              <input type="email" autoComplete="off" required className="mt-1 w-full rounded-xl border border-border bg-light px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-primary" />
            </label>
            {inhouse && (
              <label className="block text-sm font-semibold">
                Wofür interessiert sich dein Team?
                <textarea rows={3} className="mt-1 w-full rounded-xl border border-border bg-light px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-primary" />
              </label>
            )}
            <button type="submit" className="btn-secondary w-full">Test abschließen</button>
          </form>
        </>
      )}
    </dialog>
  );
}

const filterClass = 'mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-secondary focus-visible:outline-2 focus-visible:outline-primary dark:border-slate-600 dark:bg-slate-900 dark:text-white';

export default function Akademie() {
  const [chapter, setChapter] = useState('');
  const [year, setYear] = useState('');
  const [duration, setDuration] = useState('');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<'catalogue' | 'calendar'>('catalogue');
  const [form, setForm] = useState<PreviewForm | null>(null);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, []);

  const showInterest = (course?: Course) => setForm({ kind: 'interest', course });
  const showInhouse = () => setForm({ kind: 'inhouse' });

  const search = query.trim().toLocaleLowerCase('de');
  const courses = programme.courses.filter((course) =>
    (!chapter || course.chapterId === chapter) &&
    (!year || course.programYear.toString() === year) &&
    (!duration || course.durationDays.toString() === duration) &&
    (!search || [course.id, course.title, course.summary, course.practicalOutcome].join(' ').toLocaleLowerCase('de').includes(search))
  );
  const coursesByMonth = new Map<string, Course[]>();
  for (const course of [...courses].sort((a, b) => a.startDate.localeCompare(b.startDate))) {
    const month = course.startDate.slice(0, 7);
    const monthCourses = coursesByMonth.get(month) ?? [];
    monthCourses.push(course);
    coursesByMonth.set(month, monthCourses);
  }

  function resetFilters() {
    setChapter('');
    setYear('');
    setDuration('');
    setQuery('');
  }

  return (
    <>
      <SEO
        title="MOVIN Akademie | Fortbildungen für Physiotherapie in Freiburg"
        description="35 einzeln buchbare Fortbildungsmodule in Freiburg. Programm, Termine und Inhouse-Angebote der MOVIN Akademie."
        canonical={window.location.origin + '/akademie/'}
        appendSiteName={false}
        noindex
        preloadImage={heroImage}
      />
      <section className="overflow-hidden border-b border-border bg-gradient-to-br from-mint/65 via-white to-blue-tint/80 dark:from-primary/10 dark:via-[#070913] dark:to-[#10142c]">
        <div className="container-custom grid items-center gap-8 pb-12 pt-9 sm:gap-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-18 xl:gap-16">
          <div className="min-w-0 pb-1">
            <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-bold text-[#08747a] dark:text-primary-light">
              <span className="inline-flex items-center gap-2"><GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />MOVIN Akademie</span>
              <span className="rounded-full border border-current/20 px-2.5 py-0.5 text-xs">Vorschau</span>
            </p>
            <h1 className="max-w-[16ch] text-[clamp(2rem,4.35vw,4.5rem)] leading-[1.04] text-balance">Fortbildungen für Physiotherapie in Freiburg</h1>
            <p className="mt-5 max-w-[53ch] text-base leading-relaxed text-slate-700 md:text-lg dark:text-slate-200">
              Lerne, wie du Gespräche gezielter führst, Patient:innen aktiv einbindest und Behandlungsergebnisse im Praxisalltag dokumentierst.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-secondary gap-2 px-5 sm:px-7" href="#programm">Module und Termine ansehen <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
              <a className="btn-outline px-5 sm:px-7" href="#inhouse">Inhouse für Teams</a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 shrink-0 text-[#087a80] dark:text-primary" aria-hidden="true" />Geplanter Start im September 2027</li>
              <li className="flex items-center gap-1.5"><MapPin className="h-4 w-4 shrink-0 text-[#087a80] dark:text-primary" aria-hidden="true" />Freiburg im Breisgau</li>
            </ul>
          </div>
          <div className="relative min-w-0">
            <div className="absolute -bottom-2 -right-2 top-7 left-7 rounded-[2rem] bg-gradient-teal-mint opacity-45 sm:-bottom-3 sm:-right-3" aria-hidden="true" />
            <figure className="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-white shadow-xl dark:bg-[#0d122b]">
              <img src={heroImage} alt="Aktive therapeutische Begleitung bei MOVIN" className="aspect-[16/9] w-full object-cover object-center lg:aspect-[4/3]" fetchPriority="high" />
              <figcaption className="grid grid-cols-2 divide-x divide-border border-t border-border">
                <div className="px-4 py-3 sm:px-6"><strong className="block font-heading text-2xl leading-tight text-secondary dark:text-white">35 Module</strong><span className="text-xs font-medium">Einzeln buchbar</span></div>
                <div className="px-4 py-3 sm:px-6"><strong className="block font-heading text-2xl leading-tight text-secondary dark:text-white">5 Kapitel</strong><span className="text-xs font-medium">In zwei Programmjahren</span></div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <nav aria-label="Auf dieser Akademieseite" className="border-b border-border bg-white dark:bg-[#0d122b]">
        <div className="container-custom flex flex-wrap gap-x-5 gap-y-1 py-2">
          {[
            ['praxis', 'Praxisnutzen'], ['programm', 'Programm und Termine'], ['preise', 'Preise'],
            ['inhouse', 'Inhouse'], ['ansatz', 'Unser Ansatz'], ['heft', 'Programmheft'], ['faq', 'FAQ'],
          ].map(([id, label]) => (
            <a key={id} href={'#' + id} className="inline-flex min-h-10 items-center text-sm font-semibold text-secondary hover:text-[#08747a] hover:underline dark:text-white dark:hover:text-primary-light">{label}</a>
          ))}
        </div>
      </nav>

      <AcademyPractice />

      <section id="programm" className="scroll-mt-24 border-y border-border bg-light py-14 md:py-20" aria-labelledby="academy-programme-title">
        <div className="container-custom">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <h2 id="academy-programme-title">Programm und Termine</h2>
              <p className="mt-2">Wähle die Themen, die zu deinem Praxisalltag passen. Termine und Fortbildungspunkte sind vorläufig.</p>
            </div>
            <button type="button" className="btn-outline px-5 py-2.5" onClick={() => showInterest()}>Interesse vormerken</button>
          </div>
          <div className="card-base mb-6 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1.45fr_1.15fr_1fr_0.8fr] lg:p-5" aria-label="Kursfilter">
            <label className="block min-w-0 text-sm font-bold text-secondary dark:text-white">
              Module suchen
              <span className="relative block">
                <Search className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 text-slate-500" aria-hidden="true" />
                <input type="search" className={filterClass + ' pl-9'} placeholder="z. B. Gesprächsführung" value={query} onChange={(event) => setQuery(event.target.value)} />
              </span>
            </label>
            <label className="block min-w-0 text-sm font-bold text-secondary dark:text-white">
              Kapitel
              <select className={filterClass} value={chapter} onChange={(event) => setChapter(event.target.value)}>
                <option value="">Alle Kapitel</option>
                {programme.chapters.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </label>
            <label className="block min-w-0 text-sm font-bold text-secondary dark:text-white">
              Programmjahr
              <select className={filterClass} value={year} onChange={(event) => setYear(event.target.value)}>
                <option value="">Alle Jahre</option>
                {programme.programYears.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
            <label className="block min-w-0 text-sm font-bold text-secondary dark:text-white">
              Dauer
              <select className={filterClass} value={duration} onChange={(event) => setDuration(event.target.value)}>
                <option value="">Alle Formate</option>
                <option value="1">1 Tag</option>
                <option value="2">2 Tage</option>
              </select>
            </label>
          </div>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200" aria-live="polite">{courses.length} {courses.length === 1 ? 'Modul' : 'Module'}</p>
              {(chapter || year || duration || query) && <button type="button" className="min-h-11 px-2 text-sm font-semibold text-[#08747a] underline dark:text-primary-light" onClick={resetFilters}>Filter zurücksetzen</button>}
            </div>
            <div aria-label="Programmansicht" role="group" className="flex flex-wrap gap-1 rounded-full border border-border bg-white p-1 dark:bg-[#0d122b]">
              {([
                ['catalogue', 'Kurse', List],
                ['calendar', 'Termine', CalendarDays],
              ] as const).map(([id, label, Icon]) => (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}
                  className={'flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-bold ' + (view === id ? 'bg-[#0a0f4d] text-white dark:bg-primary dark:text-[#0a0f4d]' : 'text-secondary hover:bg-light dark:text-white')}>
                  <Icon className="h-4 w-4" aria-hidden="true" />{label}
                </button>
              ))}
            </div>
          </div>
          {courses.length === 0 ? (
            <div className="card-base p-6"><p>Zu diesen Filtern gibt es keine Module. Ändere die Auswahl oder setze die Filter zurück.</p></div>
          ) : view === 'catalogue' ? (
            <div className="space-y-9 md:space-y-12">
              {programme.chapters.map((item) => {
                const chapterCourses = courses.filter((course) => course.chapterId === item.id);
                if (!chapterCourses.length) return null;
                return (
                  <section key={item.id} aria-labelledby={'academy-chapter-' + item.id}>
                    <h3 id={'academy-chapter-' + item.id}>{item.title} <span className="font-medium text-[#08747a] dark:text-primary-light">· {item.subtitle}</span></h3>
                    <p className="mb-4 mt-2 text-sm sm:text-base">{item.description}</p>
                    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                      {chapterCourses.map((course) => <CourseCard key={course.id} course={course} onInterest={showInterest} />)}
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
                        <button type="button" className="flex w-full items-center justify-between gap-3 rounded-lg px-1 py-3 text-left hover:bg-mint" onClick={() => showInterest(course)}>
                          <span className="min-w-0">
                            <time dateTime={course.startDate} className="block text-xs font-semibold text-[#08747a] dark:text-primary-light">{courseDate(course)} · Modul {course.id}</time>
                            <span className="block text-sm font-bold text-secondary dark:text-white">{course.title}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#08747a] dark:text-primary-light" aria-hidden="true" />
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

      <AcademyInformation onInhouse={showInhouse} bookletUrl={bookletUrl} bookletCoverUrl={bookletCoverUrl} />
      {form && <AcademyPreviewForm form={form} onClose={() => setForm(null)} />}
    </>
  );
}

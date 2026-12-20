import {
  ArrowRight,
  Briefcase,
  CarFront,
  ChevronDown,
  ClipboardCheck,
  Clock,
  GraduationCap,
  Hotel,
  Instagram,
  Mail,
  MapPin,
  Plane,
  TrainFront,
  Users,
} from 'lucide-react';
import AcademyBooklet from './AcademyBooklet';
import programme from './akademie-data.json';
import { academyInquiryEnabled } from './preview';

const audiences = [
  { icon: Briefcase, title: 'Physiotherapeut:innen', text: 'Wähle die offenen Module, die zu deinen Fällen und deinem Arbeitsalltag passen.' },
  { icon: ClipboardCheck, title: 'Praxisinhaber:innen', text: 'Entwickle gemeinsame Standards für Gespräche, Ergebnismessung und Qualitätsmanagement.' },
  { icon: Users, title: 'Kliniken und Praxisgruppen', text: 'Bilde mehrere Mitarbeitende gezielt weiter oder hol die Fortbildung ins eigene Haus.' },
  { icon: GraduationCap, title: 'Schüler:innen und Studierende', text: 'Ergänze deine Ausbildung mit praktischen Werkzeugen und nutze den ermäßigten Tarif gegen Nachweis.' },
];

const examples = [
  {
    label: 'Modul 1.1',
    title: 'Kontextfaktoren, Placebo und Nocebo',
    text: 'Du gestaltest die ersten fünf Minuten jeder Erstbehandlung bewusst.',
  },
  {
    label: 'Modul 2.1',
    title: 'Sprache, die wirkt',
    text: 'Du ersetzt drei Nocebo-Sätze durch bessere Alternativen.',
  },
  {
    label: 'Modul 3.2',
    title: 'Outcome-Messung',
    text: 'Du erhebst bei jedem neuen Patienten einen Fragebogen am Anfang und am Ende.',
  },
];

const exampleSchedule = [
  ['09:00', 'Ankommen und Erwartungen'],
  ['09:30', 'Fachlicher Input und Studienlage'],
  ['11:00', 'Üben in Kleingruppen'],
  ['12:30', 'Mittagessen'],
  ['13:30', 'Fallarbeit mit Fällen aus der eigenen Praxis'],
  ['15:30', 'Dein Montag danach'],
  ['16:30', 'Ende'],
];

export const academyCoursePrices = [
  { title: 'Tagesmodul', subtitle: '1 Tag', standard: '295 €', options: [['Frühbucherpreis', '265 €'], ['Ausbildung und Studium', '220 €']] },
  { title: 'Zweitagesmodul', subtitle: '2 Tage', standard: '545 €', options: [['Frühbucherpreis', '490 €'], ['Ausbildung und Studium', '410 €']] },
] as const;

const prices: {
  title: string;
  subtitle: string;
  standard: string;
  options?: readonly (readonly [string, string])[];
  description?: string;
}[] = [
  ...academyCoursePrices,
  { title: 'Dreierpaket', subtitle: '3 Tagesmodule', standard: '795 €', description: 'Drei Tagesmodule deiner Wahl im selben Programmjahr.' },
];

const inhousePrices = [
  ['Ein Tag, bis acht Personen', '2.900 €'],
  ['Zwei Tage, bis acht Personen', '4.900 €'],
  ['Jede weitere Person', '250 €'],
  ['Anfahrt ab 100 km', 'nach Aufwand'],
];

const principles = [
  ['Zwischen den Terminen zählt der Alltag', 'Die Akademie zeigt dir, wie du Übungen und Vereinbarungen mit Patient:innen alltagstauglich machst.'],
  ['Patient:innen entscheiden mit', 'Ihr vereinbart Ziele, Aufgaben und nächste Schritte gemeinsam.'],
  ['Was wir nicht erfassen, können wir nicht behaupten.', 'Wir beachten den Kontext jedes Menschen und machen ihn sichtbar: Erwartungen, Alltag, Ziele.'],
  ['Hands-on und Hands-off ergänzen sich', 'Technik, Sprache, Beziehung und aktive Beteiligung greifen im Behandlungsalltag ineinander.'],
  ['Digitale Werkzeuge schaffen Zeit fürs Gespräch', 'Strukturierte Fragebögen erleichtern es, relevante Informationen zu dokumentieren und zu besprechen.'],
];

const models = [
  ['Kontext und Erwartungen', 'Sprache, Atmosphäre, Beziehung und Erwartungen sind Teil des Behandlungskontexts.'],
  ['Therapeutische Allianz nach Bordin', 'Bindung, gemeinsame Ziele und Einigkeit über die Aufgaben fördern die Zusammenarbeit.'],
  ['Gemeinsam entscheiden', 'Nach dem gewünschten Maß der Beteiligung fragen, Informationen austauschen und die Entscheidung gemeinsam umsetzen.'],
  ['Psychologisch informierte Physiotherapie', 'Sieben Phasen von Einleitung und Ausgangssituation über Wegfindung und Überprüfung bis zur Übergabe und Fortführung oder zum Abschluss.'],
  ['Flaggensystem', 'Körperliche, psychosoziale, berufliche und weitere Einflussfaktoren strukturiert erfassen und einordnen.'],
];

const reframings = [
  ['Abnutzung und Verschleiß', 'Altersübliche Veränderungen'],
  ['Knochen auf Knochen', 'Weniger Platz im Gelenk'],
  ['Damit müssen Sie leben.', 'Schauen wir gemeinsam, welche Veränderungen im Alltag infrage kommen.'],
];

const travel = [
  { icon: TrainFront, title: 'Bahn', text: 'Freiburg (Breisgau) Hauptbahnhof mit ICE-Anbindung.' },
  { icon: Plane, title: 'Flugzeug', text: 'EuroAirport Basel-Mulhouse-Freiburg, rund 70 km von Freiburg entfernt.' },
  { icon: CarFront, title: 'Auto', text: 'Anreise über die A5. Informationen zu Parkmöglichkeiten folgen mit der Kursadresse.' },
  { icon: Hotel, title: 'Übernachtung', text: 'Empfehlungen in der Nähe des Kursorts folgen.' },
];

const faqs = [
  ['Muss ich alle Module buchen?', 'Jedes Modul ist einzeln geplant. Du stellst dir dein Programm passend zu deinen Interessen zusammen.'],
  ['Gibt es Fortbildungspunkte?', 'Vorgesehen sind vorbehaltlich der Anerkennung 8 Punkte für Tagesmodule und 15 für Zweitagesmodule. Die Fortbildungspunkte für Modul 5.3 Process Physio sind in Prüfung. Eine Teilnahmebescheinigung ist vorgesehen.'],
  ['Brauche ich Vorkenntnisse?', 'Die Module bauen nicht aufeinander auf. Du kannst direkt mit dem Thema starten, das dich interessiert.'],
  ['Kann meine Praxis die Rechnung übernehmen?', 'Im geplanten Ablauf kannst du bei der Anmeldung die Rechnungsadresse deiner Praxis oder Klinik angeben.'],
  ['Was passiert, wenn ein Modul ausfällt?', 'Ein Modul ist ab sechs Teilnehmenden geplant. Für eine Absage durch den Veranstalter sieht der Entwurf die vollständige Rückerstattung vor. Die Teilnahmebedingungen werden noch abgestimmt.'],
  ['Wie bekomme ich den ermäßigten Preis?', 'Der Tarif für Schüler:innen und Studierende setzt einen gültigen Nachweis deiner Schule oder Hochschule voraus.'],
  ['Wie melde ich mich an?', academyInquiryEnabled ? 'Merke dein Interesse an einem Modul mit deinem Namen und deiner E-Mail-Adresse unverbindlich vor. Die Akademie erhält deine Anfrage und meldet sich bei dir. Die Anmeldung öffnet nach Freigabe der Termine und Teilnahmebedingungen.' : 'Du kannst in dieser Vorschau die Kursauswahl und das Vormerken ausprobieren. Später geht deine unverbindliche Vormerkung mit deinen Kontaktdaten und dem gewählten Modul per E-Mail an die Akademie. Die Anmeldung öffnet nach Freigabe der Termine und Teilnahmebedingungen.'],
];

export function AcademyPractice() {
  return (
    <section id="praxis" aria-labelledby="academy-practice-heading" className="scroll-mt-36 section-padding bg-white dark:bg-[#070913]">
      <div className="container-custom">
        <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="min-w-0">
            <h2 id="academy-practice-heading" className="max-w-3xl">Was du am Montag anders machst</h2>
            <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">
              Ob du wenig Zeit pro Rezept hast, Patient:innen immer wieder mit denselben Beschwerden kommen oder du schwer einschätzen kannst, was sich verändert hat: Jedes Modul endet mit einem konkreten Schritt für deine nächste Behandlung.
            </p>
          </div>
          <section id="film" aria-labelledby="academy-film-heading" className="card-base min-w-0 scroll-mt-36 p-4 sm:p-5">
            <h3 id="academy-film-heading" className="mb-4 text-xl sm:text-2xl">Die MOVIN Akademie im Video</h3>
            <div className="overflow-hidden rounded-2xl bg-[#0a0f4d]">
              <video controls playsInline preload="none" poster="/images/akademie/film-poster.webp" aria-label="MOVIN Akademie – Vorstellung 2027/2028" className="block aspect-video w-full">
                <source src="/videos/akademie/movin-akademie-2027-2028.mp4" type="video/mp4" />
                Dein Browser unterstützt dieses Video nicht. <a href="/videos/akademie/movin-akademie-2027-2028.mp4">Video öffnen</a>.
              </video>
            </div>
          </section>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {examples.map(({ label, title, text }) => (
            <article key={label} className="card-base p-6">
              <p className="mb-2 text-sm font-bold text-secondary dark:text-white">{label}</p>
              <h3 className="text-xl md:text-xl">{title}</h3>
              <p className="mt-3 text-base">{text}</p>
            </article>
          ))}
        </div>

        <h3 className="mt-12 md:mt-16">Für wen die Akademie gedacht ist</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl bg-light border border-border p-5">
              <Icon aria-hidden="true" className="mb-4 size-6 text-primary" />
              <h4 className="text-lg">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed">{text}</p>
            </article>
          ))}
        </div>

        <details id="ablauf" className="group mt-8 scroll-mt-36 rounded-2xl border border-border bg-light px-5 dark:border-slate-800 dark:bg-[#0d122b]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-secondary marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-3"><Clock aria-hidden="true" className="size-5 shrink-0 text-primary" /> So läuft dein Kurs ab</span>
            <ChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180" />
          </summary>
          <div className="grid gap-6 border-t border-border pt-5 pb-6 sm:grid-cols-2">
            <div className="space-y-4">
              <div>
                <h4 className="text-lg">{programme.totals.oneDay} Tagesmodule</h4>
                <p className="mt-1 text-base">Samstag, 09:00 bis 16:30 Uhr</p>
              </div>
              <div>
                <h4 className="text-lg">{programme.totals.twoDay} Zweitagesmodule</h4>
                <p className="mt-1 text-base">Samstag, 10:00 bis 17:30 Uhr<br />Sonntag, 09:00 bis 15:30 Uhr</p>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">Pausen und Verpflegung sind eingeplant. Ein Modul ist ab sechs Teilnehmenden vorgesehen.</p>
            </div>
            <div>
              <h4 className="mb-3 text-lg">Beispiel für einen Kurstag</h4>
              <ol className="space-y-2 text-sm">
                {exampleSchedule.map(([time, activity]) => (
                  <li key={time} className="flex items-baseline gap-3">
                    <time className="shrink-0 font-semibold tabular-nums text-secondary dark:text-white">{time}</time>
                    <span>{activity}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

function AcademyPrices({ onInhouse }: { onInhouse: () => void }) {
  return (
    <section id="preise" aria-labelledby="academy-prices-heading" className="scroll-mt-36 section-padding bg-light">
      <div className="container-custom">
        <h2 id="academy-prices-heading">Preise und Teilnahme</h2>
        <p className="mt-4 max-w-3xl">Wähle ein einzelnes Modul oder kombiniere drei Tagesmodule. Die Verpflegung ist im Kursentwurf jeweils enthalten.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {prices.map(({ title, subtitle, standard, options, description }) => (
            <article key={title} className="card-base p-6 lg:p-8">
              <p className="mb-2 text-sm font-bold text-secondary dark:text-white">{subtitle}</p>
              <h3 className="text-2xl md:text-2xl">{title}</h3>
              <p className="my-4 font-heading text-4xl font-bold text-secondary dark:text-white">
                {standard}{options && <span className="ml-2 font-sans text-sm font-normal text-slate-600 dark:text-slate-300">regulär</span>}
              </p>
              {options && <dl className="space-y-2 text-sm">
                {options.map(([label, amount]) => (
                  <div key={label} className="flex items-baseline justify-between gap-3 border-t border-border pt-2">
                    <dt>{label}</dt><dd className="shrink-0 font-bold">{amount}</dd>
                  </div>
                ))}
              </dl>}
              {description && <p className="text-base">{description}</p>}
            </article>
          ))}
        </div>
        <p className="mt-4 max-w-4xl text-sm text-slate-600 dark:text-slate-300">
          Preisentwurf vom 12.11.2026. Der Frühbucherpreis gilt laut Entwurf bis drei Monate vor Kursbeginn, der ermäßigte Tarif gegen Nachweis. Die Umsatzsteuer und die Teilnahmebedingungen, einschließlich der vorgesehenen Stornofrist von sechs Wochen, sind noch offen.
        </p>

        <article id="inhouse" aria-labelledby="academy-inhouse-heading" className="mt-10 grid scroll-mt-36 gap-8 rounded-3xl border border-primary/20 bg-light p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 id="academy-inhouse-heading">Inhouse für Praxen und Kliniken</h3>
            <p className="mt-3">Ihr arbeitet in euren Räumen an euren Fällen und entwickelt gemeinsame Standards, die alle im Team anwenden können.</p>
            <p className="mt-4 break-words text-sm">Anfragen: <a className="font-semibold underline" href="mailto:akademie@movin-freiburg.de">akademie@movin-freiburg.de</a> · Telefon <a className="whitespace-nowrap font-semibold underline" href="tel:+497617073366">0761 7073366</a></p>
            <button type="button" className="btn-secondary mt-6 gap-2" onClick={onInhouse}>Inhouse anfragen <ArrowRight aria-hidden="true" className="size-4" /></button>
          </div>
          <div className="rounded-2xl bg-white/80 p-5 dark:bg-[#0d122b]">
            <h4 className="mb-3 text-lg">Geplante Konditionen</h4>
            <dl className="space-y-2 text-sm">
              {inhousePrices.map(([label, amount]) => (
                <div key={label} className="flex items-baseline justify-between gap-3 border-t border-border pt-2">
                  <dt>{label}</dt><dd className="shrink-0 text-right font-bold">{amount}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Vorgesehen sind 50 % bei Auftrag und der Rest 14 Tage vor dem Termin.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function AcademyApproach() {
  return (
    <section id="ansatz" aria-labelledby="academy-approach-heading" className="scroll-mt-36 section-padding bg-white dark:bg-[#070913]">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="academy-approach-heading">Unser fachlicher Ansatz</h2>
            <p className="mt-4">Die Akademie verbindet physiotherapeutisches Handwerk mit Zusammenarbeit, verständlicher Sprache und strukturierter Ergebnismessung.</p>
            <p className="mt-4">Wir machen Physiotherapie selbstbewusst: mit Therapeut:innen, die wissen, dass Worte, Beziehung und Kontext genauso wirken wie ihre Hände, und die diese Wirkung zeigen können.</p>
            <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">Die Profile der fachlichen Leitung und der Dozierenden sowie Informationen zu Partnern folgen nach Freigabe.</p>
          </div>
          <article className="card-base p-6 sm:p-8">
            <h3 className="mb-4 text-2xl md:text-2xl">Fünf Leitsätze</h3>
            <dl className="space-y-3">
              {principles.map(([title, description]) => (
                <div key={title} className="border-t border-border pt-3">
                  <dt className="font-bold text-secondary dark:text-white">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed">{description}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        <div className="mt-8 space-y-3">
          <details className="group card-base px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-3 py-4 font-bold text-secondary marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
              Hands-Off, Modelle und Gesprächsführung
              <ChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180" />
            </summary>
            <div className="border-t border-border pt-5 pb-6">
              <p className="text-base">Die Module orientieren sich unter anderem am Fachbuch <em>Hands-off in der Physiotherapie</em> von Hannu Luomajoki und Christoph Schwertfellner (Hrsg., Thieme 2025). Hands-Off heißt nicht: Hände weg. Es heißt, dass deine Patient:innen verstehen, was passiert, mitentscheiden und wissen, was sie selbst tun können. So wirkt die Behandlung weiter, auch zwischen den Terminen.</p>
              <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {models.map(([title, description]) => (
                  <div key={title} className="rounded-2xl bg-light p-4">
                    <dt className="font-bold text-secondary dark:text-white">{title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed">{description}</dd>
                  </div>
                ))}
              </dl>
              <h4 className="mt-6 mb-3 text-lg">Befunde verständlich besprechen</h4>
              <ul className="grid gap-3 sm:grid-cols-3">
                {reframings.map(([phrase, alternative]) => (
                  <li key={phrase} className="rounded-2xl bg-primary/10 p-4 text-sm">
                    <span className="block">„{phrase}“</span>
                    <span className="my-1 block font-semibold text-secondary dark:text-white">Mögliche Alternative</span>
                    <span className="block">„{alternative}“</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">In der Studie von Bingel et al. (2011) wurden vier Versuchsbedingungen zum Einfluss von Erwartungen auf die Wirkung eines Schmerzmittels verglichen. Sie dient im Entwurf als Gesprächsanlass für den Kurs zur Sprache.</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Die sechs Kennzahlen aus dem Buchentwurf sowie die grafische Darstellung der Studie sind zur fachlichen Quellenprüfung vorgemerkt.</p>
            </div>
          </details>

          <details id="wirkung" className="group card-base scroll-mt-36 px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-3 py-4 font-bold text-secondary marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
              Wie MOVIN Veränderungen dokumentiert
              <ChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180" />
            </summary>
            <div className="border-t border-border pt-5 pb-6">
              <h4 className="text-lg">Am Anfang: 409 Erstaufnahmen</h4>
              <p className="mt-2 text-base">Neben dem körperlichen Befund halten wir fest, ob die Beschwerden vor allem körperlich, psychisch oder sozial geprägt sind.</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {[
                  ['58 %', 'körperlich'],
                  ['22 %', 'psychisch'],
                  ['10 %', 'sozial'],
                  ['8 %', 'gemischt'],
                  ['2 %', 'offen'],
                ].map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse rounded-2xl bg-light p-4">
                    <dt className="mt-1 text-sm">{label}</dt>
                    <dd className="font-heading text-2xl font-bold text-secondary dark:text-white">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm">27 % zeigen psychosoziale Warnzeichen (Yellow Flags), 15 % eine belastende Arbeitssituation (Blue Flags).</p>
              <h4 className="mt-7 text-lg">Am Ende: Schmerz im Schnitt halbiert</h4>
              <p className="mt-2 text-base">Schmerz von 6,4 auf 3,2. Ab etwa 2 Punkten spüren Patient:innen eine deutliche Besserung, hier sind es gut 3 Punkte.</p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  ['Fast 9 von 10', 'haben am Ende weniger Schmerz'],
                  ['8 von 10', 'können ihren Beruf ausüben (vorher 6 von 10)'],
                  ['2 von 3', 'erreichen ihr persönliches Therapieziel'],
                ].map(([value, label]) => (
                  <div key={value} className="flex flex-col-reverse rounded-2xl bg-light border border-border p-4">
                    <dt className="mt-1 text-sm">{label}</dt>
                    <dd className="font-heading text-xl font-bold text-secondary dark:text-white">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Interne Auswertung MOVIN Physiotherapie, 01.08. bis 15.11.2026, 409 Erstaufnahmen, 84 abgeschlossene Therapien, anonymisiert. Die Einordnung körperlich, psychisch, sozial ist eine Einschätzung der Therapeut:innen. Ein Teil der Besserung ist natürlicher Verlauf: 3 von 10 merken schon vor dem ersten Termin eine Besserung. Erhoben mit der Process Physio App. Ein ursächlicher Behandlungseffekt lässt sich aus dieser Auswertung nicht ableiten.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function AcademyParticipation() {
  return (
    <section id="freiburg" aria-labelledby="academy-venue-heading" className="scroll-mt-36 section-padding bg-light">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div id="fortbildungspunkte" className="scroll-mt-36">
            <h2>Fortbildungspunkte</h2>
            <p className="mt-4">Geplant sind 8 Punkte pro Tagesmodul und 15 pro Zweitagesmodul, vorbehaltlich der Anerkennung. Das Magazin sieht insgesamt 274 Punkte vor. Für 266 Punkte gilt die bisherige Planung, weitere 8 Punkte für Modul 5.3 Process Physio sind in Prüfung.</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Ein Fortbildungspunkt entspricht 45 Minuten Unterricht. Eine Teilnahmebescheinigung mit den Nachweisangaben ist vorgesehen.</p>
          </div>
          <div>
            <h2 id="academy-venue-heading" className="flex items-center gap-3"><MapPin aria-hidden="true" className="size-7 shrink-0 text-primary" /> Lernen in Freiburg</h2>
            <p className="mt-4">Die Kurse sind in Freiburg im Breisgau geplant. Die genaue Adresse folgt. Wenn du länger bleiben möchtest, lassen sich die Kurstage gut mit einem Wochenende in Freiburg verbinden.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {travel.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card-base p-5">
              <Icon aria-hidden="true" className="mb-3 size-5 text-primary" />
              <h3 className="text-lg md:text-lg">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed">{text}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

function AcademyFaq() {
  return (
    <section id="faq" aria-labelledby="academy-faq-heading" className="scroll-mt-36 section-padding bg-white dark:bg-[#070913]">
      <div className="container-custom grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <h2 id="academy-faq-heading">Häufige Fragen</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group card-base px-5">
                <summary className="flex cursor-pointer list-none justify-between gap-3 py-4 font-bold text-secondary marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
                  {question}<ChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180" />
                </summary>
                <p className="border-t border-border pt-3 pb-4 text-base">{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <aside id="akademie-kontakt" className="card-base scroll-mt-36 p-6 sm:p-8">
          <h3 className="text-2xl md:text-2xl">Kontakt zur Akademie</h3>
          <p className="mt-3 text-base">Für Fragen zum Programm, zu Inhouse-Schulungen und zur Teilnahme.</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-start gap-3"><Mail aria-hidden="true" className="size-5 shrink-0 text-primary" /><span className="break-all">akademie@movin-freiburg.de</span></li>
            <li className="flex items-start gap-3"><Instagram aria-hidden="true" className="size-5 shrink-0 text-primary" /><span>@movin.akademie</span></li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

export function AcademyInformation({ onInhouse }: { onInhouse: () => void }) {
  return (
    <>
      <AcademyPrices onInhouse={onInhouse} />
      <AcademyBooklet />
      <AcademyApproach />
      <AcademyParticipation />
      <AcademyFaq />
    </>
  );
}

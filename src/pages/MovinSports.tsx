import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Activity, ArrowRight, CheckCircle2, ChevronDown, ClipboardCheck, Dumbbell, Footprints, MapPin, Phone, Target, Users } from 'lucide-react';
import SEO from '../components/seo/SEO';
import SportsInquiryForm from '../features/sports/SportsInquiryForm';

const tests = [
  { id: 'test-movin-check', title: 'Movin Check', goal: 'Return to Walk und Work', description: 'Du willst nach einer Operation oder Verletzung wieder sicher gehen, Treppen steigen oder arbeiten. Wir messen Kraft beider Seiten, Beweglichkeit, Gleichgewicht und die Alltagsbewegung, auf die es dir ankommt.', duration: '30 Minuten', location: 'Lorettoberg, Mooswald', price: 60, icon: Footprints },
  { id: 'test-verlauf', title: 'Verlaufstest', goal: 'Return to Run', description: 'Du bist mitten in der Reha und willst wissen: Darf ich wieder laufen und springen? Wir messen Kraft beider Seiten, Beweglichkeit, Gleichgewicht und deine Beinachse im Video.', duration: '45 Minuten', location: 'Lorettoberg, Mooswald', price: 90, icon: Activity },
  { id: 'test-return-to-sport', title: 'Return to Sport Test', goal: 'Return to Sport', description: 'Du willst wieder voll ins Training einsteigen und wissen, ob dein Körper bereit ist. Wir messen Kraft, Sprungtests, Sprungkraft auf Messplatten und wie sicher du dich fühlst.', duration: '90 Minuten', location: 'Lorettoberg, Mooswald', price: 200, icon: Dumbbell },
  { id: 'test-return-to-competition', title: 'Return to Competition Test', goal: 'Return to Competition', description: 'Du spielst im Verein oder im Wettkampf und willst wissen, ob du unter Druck bereit bist. Wir messen Sprünge unter Ermüdung, Sprint und Reaktion auf dem Skillcourt, auch mit Ablenkung wie im Spiel.', duration: '90 Minuten', location: 'Mooswald', price: 250, icon: Target },
];

const inquiryOptions = [
  { id: 'beratung', title: 'Ich möchte beraten werden' },
  ...tests.map(({ id, title, location }) => ({ id, title, mooswaldOnly: location === 'Mooswald' })),
  { id: 'paket-comeback', title: 'Paket Comeback' },
  { id: 'team-check', title: 'Team Check / Mannschaft', mooswaldOnly: true },
];

const stages = [
  ['Return to Walk', 'sicher gehen und Treppen steigen', 'Movin Check', 'test-movin-check'],
  ['Return to Work', 'belastbar im Beruf', 'Movin Check', 'test-movin-check'],
  ['Return to Run', 'wieder laufen und springen', 'Verlaufstest', 'test-verlauf'],
  ['Return to Sport', 'volles Training im Verein', 'RTS Test', 'test-return-to-sport'],
  ['Return to Competition', 'bereit für den Wettkampf', 'RTC Test', 'test-return-to-competition'],
];

const audiences = [
  { title: 'Alltag und Beruf', text: 'Nach Knie- oder Hüftprothese, bei Arthrose, nach einem Bruch oder mit Rückenbeschwerden im Job. Du willst wissen, ob es für deinen Alltag und deine Arbeit reicht.', tags: 'Return to Walk · Return to Work', image: '/images/sports/sports-alltag-beruf-mooswald.webp', alt: 'Patientin beim Aufstehtest im Mooswald-Trainingsraum' },
  { title: 'Nach OP oder Verletzung', text: 'Kreuzband, Meniskus, Sprunggelenk, Oberschenkel, Leiste oder Schulter. Wir begleiten dich mit Zwischentests bis zurück in Training und Wettkampf.', tags: 'Return to Run · Return to Sport · Return to Competition', image: '/images/sports/sports-reha-verletzung-mooswald.webp', alt: 'Sportler beim Einbein-Stabilitätstest auf einer Messplatte am Mooswald' },
  { title: 'Teams und Vereine', text: 'Der Team Check zeigt in rund 15 Minuten pro Person, wo Ihr Team steht. Am Mooswald, zum Beispiel vor der Saison oder in der Pause.', tags: 'Team Check · Preis auf Anfrage', image: '/images/sports/sports-teams-vereine-mooswald.webp', alt: 'Sportgruppe bei einem begleiteten Agilitätstest auf dem Mooswald-Skillcourt' },
];

const measurements = [
  ['Kraft', 'fixiert gemessen, beide Seiten im Vergleich'],
  ['Sprungkraft', 'Sprunghöhe und Landung auf Kraftmessplatten'],
  ['Gleichgewicht', 'im Stand und in Bewegung'],
  ['Beweglichkeit', 'deiner betroffenen Region'],
  ['Sprint und Reaktion', 'Tempo und Entscheidungen wie im Spiel, Skillcourt am Mooswald'],
  ['Dein Gefühl', 'wie sicher du dich für die Rückkehr fühlst, per Fragebogen'],
];

const report = [
  ['Kraft Oberschenkel vorne', 94],
  ['Kraft Oberschenkel hinten', 87],
  ['Sprunghöhe einbeinig', 92],
  ['Hop-Tests', 95],
  ['Gleichgewicht', 97],
] as const;

const steps = [
  ['Termin anfragen', 'Über das Anfrageformular, an der Rezeption deines Standorts oder telefonisch. Wir sagen dir, welcher Test gerade passt. Die Tests laufen in festen Testwochen.'],
  ['Fragebogen ausfüllen', 'Mit der Terminbestätigung bekommst du den Link zu deinem Fragebogen. Du füllst ihn vorab online aus, das dauert etwa 10 Minuten.'],
  ['Test machen', 'Bring Sportkleidung, Sportschuhe und, falls vorhanden, deinen OP-Bericht mit. Wir messen immer zuerst die gesunde Seite.'],
  ['Ergebnis besprechen', 'Du bekommst einen verständlichen Bericht mit Ampel und drei Trainingsschwerpunkten. Auf Wunsch auch für deine Ärztin, deinen Arzt oder dein Trainerteam.'],
];

const teamChecks = [
  'Kraft der Beine und Nordic-Test für die hintere Oberschenkelmuskulatur',
  'Sprungkraft beidbeinig und einbeinig auf Kraftmessplatten',
  'Sprint und Reaktion auf dem Skillcourt',
  'Seitenunterschiede auf einen Blick, mit Ampel je Person',
  'Ideal vor der Saison, in der Winterpause und zum Saisonende',
];

const faqs = [
  ['Wer zahlt die Tests?', 'Die Tests sind Selbstzahlerleistungen. Private Krankenversicherungen erstatten manchmal einen Teil, frag am besten vorher bei deiner Versicherung nach. Mit Privatrezept rechnen wir entsprechend ab.'],
  ['Brauche ich eine Verordnung?', 'Nein, du kannst jeden Test auch ohne Verordnung buchen. Nach einer Operation sprechen wir den Zeitpunkt gern mit deiner Ärztin oder deinem Arzt ab.'],
  ['Wann ist der richtige Zeitpunkt?', 'Das hängt von deiner Verletzung ab. Nach einer Kreuzband-OP zum Beispiel ist der Verlaufstest oft ab Woche 12 sinnvoll, der Return to Sport Test meist ab Monat 6. Wir richten uns nach deinen Werten, nicht nur nach dem Kalender.'],
  ['Was passiert, wenn ich noch nicht grün bin?', 'Dann weißt du genau, woran du arbeiten musst. Du bekommst drei Trainingsschwerpunkte und wir testen in 2 bis 4 Wochen erneut.'],
  ['Ersetzt der Test die ärztliche Freigabe?', 'Nein. Der Test liefert Messwerte für eine gute Entscheidung. Die triffst du gemeinsam mit uns und deiner Ärztin oder deinem Arzt.'],
  ['Wo finden die Tests statt?', 'Movin Check, Verlaufstest und Return to Sport Test bieten wir am Lorettoberg und am Mooswald an, jeweils in festen Testwochen. Den Return to Competition Test und den Team Check machen wir am Mooswald, dort steht der Skillcourt.'],
  ['Wir möchten uns als Sportmannschaft testen lassen. Wie funktioniert das?', 'Wir erstellen euch anhand der Sportart und euren Zielen ein individuelles Angebot. Am Ende stehen individuelle Analysen, Teamauswertung und Trainingsempfehlungen.'],
  ['Was passiert mit meinen Daten?', 'Deine Messwerte speichern wir unter einem Kürzel statt unter deinem Namen. Die Zuordnung kennt nur deine Praxis.'],
];

const locations = [
  { name: 'Lorettoberg', address: 'Mercystraße 14, 79100 Freiburg', offer: 'Movin Check, Verlaufstest, Return to Sport Test', phone: '+49 761 707 33 66', tel: '+497617073366', path: '/standorte/physiotherapie-freiburg-lorettoberg/' },
  { name: 'Mooswald', address: 'Wirthstraße 9, 79110 Freiburg', offer: 'alle Tests, Return to Competition Test, Team Check', phone: '+49 761 707 33 77', tel: '+497617073377', path: '/standorte/physiotherapie-freiburg-mooswald/' },
];

export default function MovinSports() {
  const [inquiryTest, setInquiryTest] = useState('beratung');
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, []);

  return (
    <>
      <SEO title="Movin Sports | MOVIN Physiotherapie Freiburg" description="MOVIN Sports begleitet dich mit vier physiotherapeutischen Tests zurück in Alltag, Beruf und Sport. Tests und Preise am Lorettoberg und Mooswald." canonical={window.location.origin + '/training/movin-sports/'} appendSiteName={false} noindex />
      <section id="top" className="relative overflow-hidden cta-footer-gradient text-white">
        <div className="container-custom relative grid items-center gap-6 py-8 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:py-12">
          <div className="min-w-0">
            <Link to="/training/" className="mb-2 inline-flex min-h-9 items-center gap-2 text-sm text-white/80 hover:text-white sm:mb-3">Training <span aria-hidden="true">/</span> MOVIN Sports</Link>
            <img src="/images/sports/movin-sports-logo-negativ.webp" width="720" height="257" alt="MOVIN Sports" className="mb-3 h-auto w-36 sm:mb-4 sm:w-44" fetchPriority="high" />
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary-light sm:text-sm">Movin Sports in Freiburg</p>
            <h1 className="text-[clamp(1.95rem,3.8vw,3.65rem)] leading-[1.07] text-white">Return to Sport<br /><span className="text-gradient-teal-mint">mit Messwerten</span><br />statt Bauchgefühl.</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 xl:text-lg">Nach einer Operation, einer Verletzung oder vor dem nächsten Schritt: Wir messen Kraft, Sprungkraft, Gleichgewicht und Beweglichkeit mit geprüften Messgeräten. Du bekommst einen verständlichen Bericht mit Ampel und weißt, welcher Schritt jetzt für dich passt.</p>
            <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
              <a href="#tests" className="btn-primary min-h-11 gap-2 px-5 py-3">Tests und Preise <ArrowRight className="size-4" aria-hidden="true" /></a>
              <a href="#teams" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Für Teams und Vereine</a>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-white/15 bg-white/10 p-4 shadow-xl backdrop-blur-sm sm:p-5">
            <h2 className="mb-3 text-xl font-bold text-white sm:text-2xl">Dein Weg zurück in fünf Stufen</h2>
            <ol className="space-y-2">
              {stages.map(([title, detail, test, target], index) => (
                <li key={title} className="flex items-start gap-3 rounded-xl bg-white/[0.09] p-2.5 sm:items-center sm:p-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-teal-mint text-sm font-bold text-[#0a0f4d]">{index + 1}</span>
                  <div className="min-w-0 flex-1"><strong className="block text-white">{title}</strong><span className="block text-sm leading-snug text-white/75">{detail}</span><a href={'#' + target} className="mt-1 inline-block min-h-6 text-xs font-semibold text-white underline sm:hidden">{test}</a></div>
                  <a href={'#' + target} className="hidden min-h-6 shrink-0 items-center text-xs font-semibold text-white underline sm:inline-flex">{test}</a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="border-b border-border bg-mint/60 dark:bg-primary/10">
        <div className="container-custom grid grid-cols-2 gap-4 py-6 md:grid-cols-4 md:gap-6">
          {[
            ['4 Tests', 'von Alltag bis Wettkampf'],
            ['2 Standorte', 'Lorettoberg und Mooswald'],
            ['Kraftmessplatten', 'links und rechts im Vergleich'],
            ['Skillcourt', 'Sprint und Reaktion am Mooswald'],
          ].map(([title, detail]) => <div key={title}><strong className="block text-lg text-secondary dark:text-white">{title}</strong><p className="mt-1 text-sm">{detail}</p></div>)}
        </div>
      </div>
      <nav aria-label="Auf dieser Sports-Seite" className="border-b border-border bg-white dark:bg-[#0d122b]">
        <div className="container-custom flex flex-wrap gap-x-5 gap-y-1 py-2">
          {[['fuer-wen', 'Für wen'], ['video', 'Video'], ['tests', 'Tests und Preise'], ['ablauf', 'Ablauf'], ['messung', 'Was wir messen'], ['teams', 'Teams'], ['faq', 'FAQ'], ['kontakt', 'Kontakt']].map(([id, label]) => <a key={id} href={'#' + id} className="inline-flex min-h-10 items-center text-sm font-semibold text-secondary hover:text-primary hover:underline dark:text-white">{label}</a>)}
        </div>
      </nav>

      <section id="fuer-wen" className="section-padding scroll-mt-24 bg-white dark:bg-[#070913]">
        <div className="container-custom">
          <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div className="min-w-0 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-secondary dark:text-primary-light">Für wen</p>
              <h2>Ein Angebot, <span className="text-gradient-teal-mint">drei Wege zurück</span></h2>
              <p className="mt-3">Gleiche Messgeräte, gleiche Tests an jedem Standort. Was wir daraus machen, richtet sich nach deinem Ziel.</p>
              <a href="#tests" className="btn-outline mt-5 gap-2 px-5 py-2.5">Alle Tests ansehen <ArrowRight className="size-4" aria-hidden="true" /></a>
            </div>
            <section id="video" aria-labelledby="sports-video-heading" className="card-base min-w-0 scroll-mt-24 p-4 sm:p-5">
              <h3 id="sports-video-heading" className="mb-4 text-xl sm:text-2xl">MOVIN Sports im Video</h3>
              <div className="overflow-hidden rounded-2xl bg-[#0a0f4d]">
                <video controls playsInline preload="none" poster="/images/sports/movin-sports-video-poster.webp" aria-label="MOVIN Sports – Vorstellung der Tests" className="block aspect-video w-full">
                  <source src="/videos/sports/movin-sports-homepage.mp4" type="video/mp4" />
                  Dein Browser unterstützt dieses Video nicht. <a href="/videos/sports/movin-sports-homepage.mp4">Video öffnen</a>.
                </video>
              </div>
            </section>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {audiences.map(item => (
              <article key={item.title} className="card-base overflow-hidden">
                <img src={item.image} alt={item.alt} width={1280} height={800} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
                <div className="p-5 sm:p-6"><h3 className="text-xl">{item.title}</h3><p className="mt-3 text-sm leading-relaxed">{item.text}</p><p className="mt-4 text-sm font-semibold text-secondary dark:text-primary-light">{item.tags}</p></div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-right text-xs text-slate-500 dark:text-slate-400">Symbolbilder auf Basis von Mooswald-Standortfotos (KI-generiert)</p>
        </div>
      </section>

      <section id="tests" className="section-padding scroll-mt-24 border-y border-border bg-light">
        <div className="container-custom">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-secondary dark:text-primary-light">Tests und Preise</p>
              <h2>Vier Tests, <span className="text-gradient-teal-mint">eine klare Frage</span></h2>
              <p className="mt-3">Jeder Test beantwortet genau eine Frage: Bin ich bereit für den nächsten Schritt? Test, Auswertung und dein Bericht sind im Preis enthalten.</p>
            </div>
            <a href="#kontakt" className="btn-primary gap-2 px-5 py-2.5">Termin anfragen <ArrowRight className="size-4" aria-hidden="true" /></a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {tests.map(({ id, title, goal, description, duration, location, price, icon: Icon }) => (
              <article id={id} key={id} className="card-base flex min-w-0 scroll-mt-24 flex-col p-5 sm:p-6">
                <div className="flex min-h-7 items-center gap-2">
                  <Icon aria-hidden="true" className="size-7 shrink-0 text-primary dark:text-primary-light" />
                  <p className="text-xs font-bold uppercase tracking-wide text-secondary dark:text-primary-light">{goal}</p>
                </div>
                <h3 className="mt-2 text-xl leading-tight sm:min-h-[2.5em]">{title}</h3>
                <div className="mt-4 rounded-2xl bg-primary/10 p-3 sm:p-4">
                  <strong className="font-heading text-4xl font-bold leading-tight text-secondary dark:text-white">{price} €</strong>
                  <dl className="mt-3 space-y-2 border-t border-primary/20 pt-3 text-sm">
                    <div className="flex items-baseline justify-between gap-2"><dt className="shrink-0 font-semibold">Dauer</dt><dd className="min-w-0 text-right">{duration}</dd></div>
                    <div className="flex items-baseline justify-between gap-2"><dt className="shrink-0 font-semibold">Wo</dt><dd className="min-w-0 text-right">{location}</dd></div>
                  </dl>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
          <article className="mt-6 grid items-center gap-5 rounded-3xl bg-gradient-to-br from-mint/80 to-blue-tint/80 p-6 sm:grid-cols-[1fr_auto] sm:p-8 dark:from-primary/15 dark:to-secondary/30">
            <div><p className="text-sm font-bold text-primary-hover dark:text-primary-light">Paket Comeback</p><h3 className="mt-2 text-2xl">Die ganze Rückkehr in den Sport begleitet</h3><p className="mt-3 max-w-3xl">4 Termine: 2 Verlaufstests, Return to Sport Test und Return to Competition Test. Typisch nach einer Kreuzband-OP. Du sparst 110 € gegenüber den Einzelpreisen.</p></div>
            <div className="text-secondary dark:text-white sm:text-right"><strong className="block text-4xl font-black">520 €</strong><p className="mt-1 text-sm">statt <s>630 €</s></p></div>
          </article>
          <p className="mt-4 text-sm">Endpreise inkl. MwSt., Stand 02.11.2026. Selbstzahlerleistung, mit Privatrezept rechnen wir entsprechend ab. Team Check für Vereine: Preis auf Anfrage.</p>
        </div>
      </section>

      <section id="messung" className="section-padding scroll-mt-24 bg-secondary text-white">
        <div className="container-custom grid gap-6 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-6">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary-light">Was wir messen</p>
            <h2 className="text-white">Messwerte <span className="text-gradient-teal-mint">statt Bauchgefühl</span></h2>
            <p className="mt-3 text-white/85">Wir vergleichen immer beide Seiten. So siehst du, wie viel deine betroffene Seite im Vergleich zur gesunden schon kann.</p>
          </div>
          <figure className="min-w-0 rounded-3xl bg-white p-5 text-secondary shadow-xl dark:bg-[#0d122b] dark:text-white sm:p-7 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4"><div><h3 className="text-xl text-secondary dark:text-white">Dein Bericht</h3><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Return to Sport Test · Knie rechts · Test-ID MS-0000-3</p></div><span className="rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">Gelb</span></div>
            <dl className="mt-5 space-y-5">
              {report.map(([label, value]) => <div key={label}><div className="mb-1 flex items-baseline justify-between gap-2 text-sm"><dt className="font-medium">{label}</dt><dd className="font-bold">{value} %</dd></div><div className="relative h-2.5 rounded-full bg-slate-100 dark:bg-slate-700" aria-hidden="true"><div className={'h-full rounded-full ' + (value < 90 ? 'bg-amber-400' : 'bg-primary')} style={{ width: value + '%' }} /><div className="absolute -top-1 bottom-[-4px] left-[90%] border-l-2 border-[#0a0f4d] dark:border-slate-200" /></div></div>)}
            </dl>
            <div className="mt-6 rounded-xl bg-primary/10 p-4"><strong>Deine drei Schwerpunkte:</strong><p className="mt-1 text-sm text-secondary dark:text-white">Kraft Oberschenkel hinten, Landung nach einbeinigem Sprung, Sprint mit Richtungswechsel. Nächster Test in 3 Wochen.</p></div>
            <figcaption className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">Beispielbericht mit erfundenen Werten. Prozent = betroffene Seite im Verhältnis zur gesunden, Strich = Ziel 90 %.</figcaption>
          </figure>
          <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
            <dl className="grid gap-3 sm:grid-cols-2">
              {measurements.map(([title, text]) => <div key={title} className="rounded-2xl border border-white/15 bg-white/[0.08] p-4"><dt className="font-bold text-primary-light">{title}</dt><dd className="mt-1 text-sm text-white/85">{text}</dd></div>)}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-white/80"><strong>Warum das wichtig ist:</strong> Wer nach einer Kreuzband-OP klare Rückkehrkriterien erfüllt, verletzt sich deutlich seltener erneut am Knie (<a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/27162233/" target="_blank" rel="noopener noreferrer">Grindem et al. 2016, British Journal of Sports Medicine</a>).</p>
          </div>
        </div>
      </section>

      <section id="ablauf" className="section-padding scroll-mt-24 bg-light">
        <div className="container-custom">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-secondary dark:text-primary-light">So läuft es</p>
          <h2>In vier Schritten <span className="text-gradient-teal-mint">zu deinem Ergebnis</span></h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], index) => <article key={title} className="card-base p-5 sm:p-6"><span className="mb-4 grid size-11 place-items-center rounded-full bg-mint text-lg font-bold text-secondary dark:bg-primary/20 dark:text-primary-light">{index + 1}</span><h3 className="text-xl">{title}</h3><p className="mt-3 text-sm leading-relaxed">{text}</p></article>)}
          </div>
          <div id="fragebogen" className="mt-7 flex scroll-mt-24 flex-col items-start gap-4 rounded-3xl border border-primary/20 bg-white p-6 sm:flex-row sm:items-center dark:bg-[#0d122b]">
            <ClipboardCheck className="size-9 shrink-0 text-primary-hover dark:text-primary-light" aria-hidden="true" />
            <div className="flex-1"><h3 className="text-xl">Dein Fragebogen <span className="ml-1 inline-block text-xs font-bold tracking-widest text-primary-hover dark:text-primary-light">VOR DEM TEST</span></h3><p className="mt-2 text-sm">Bitte füll den Fragebogen vor deinem Termin aus. So bleibt im Test mehr Zeit für die Messungen. Welcher Fragebogen zu dir passt, steht in deiner Terminbestätigung.</p></div><a href="#kontakt" className="btn-outline shrink-0 px-5 py-2.5 text-sm">Praxis kontaktieren</a>
          </div>
        </div>
      </section>

      <section id="teams" className="section-padding scroll-mt-24 bg-white dark:bg-[#070913]">
        <div className="container-custom grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div><Users className="mb-4 size-9 text-primary dark:text-primary-light" aria-hidden="true" /><p className="mb-2 text-sm font-bold uppercase tracking-widest text-secondary dark:text-primary-light">Für Teams und Vereine</p><h2>Team Check: <span className="text-gradient-teal-mint">wissen, wo Ihr Team steht</span></h2><p className="mt-4">Wir testen Ihre Mannschaft mit denselben Messgeräten wie unsere Patient*innen. Sie bekommen eine Übersicht für das Trainerteam und für jede Spielerin und jeden Spieler einen eigenen Bericht.</p>
            <h3 className="mt-7 text-xl">Bereits im Einsatz bei</h3><div className="mt-4 flex flex-wrap items-center gap-4">
              <a href="https://www.ehcf.de/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-border bg-white p-4"><img src="/images/partner-logos/logo-ehc-freiburg.png" alt="EHC Freiburg" className="h-14 w-24 object-contain" loading="lazy" /></a>
              <a href="https://redsparrows.de/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-border bg-white p-4"><img src="/images/partner-logos/logo-red-sparrows.png" alt="Red Sparrows Freiburg" className="h-14 w-24 object-contain" loading="lazy" /></a>
            </div>
          </div>
          <article className="card-base p-6 sm:p-8"><h3 className="text-2xl">So läuft der Team Check</h3><div className="mt-5 grid gap-3 sm:grid-cols-3"><div className="rounded-xl bg-light p-3"><strong>ca. 15 min</strong><p className="text-sm">pro Person</p></div><div className="rounded-xl bg-light p-3"><strong>Mooswald</strong><p className="text-sm">mit Skillcourt</p></div><div className="rounded-xl bg-light p-3"><strong>auf Anfrage</strong><p className="text-sm">Preis je Teamgröße</p></div></div>
            <ul className="mt-6 space-y-3">{teamChecks.map(check => <li key={check} className="flex items-start gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary-hover dark:text-primary-light" aria-hidden="true" />{check}</li>)}</ul><a href="#kontakt" className="btn-secondary mt-6 gap-2" onClick={() => setInquiryTest('team-check')}>Team Check anfragen <ArrowRight className="size-4" aria-hidden="true" /></a>
          </article>
        </div>
      </section>

      <section id="faq" className="section-padding scroll-mt-24 border-t border-border bg-light">
        <div className="container-custom max-w-4xl"><div className="text-center"><p className="mb-2 text-sm font-bold uppercase tracking-widest text-secondary dark:text-primary-light">FAQ</p><h2>Häufig gestellte Fragen</h2><p className="mt-3">Die wichtigsten Antworten rund um deinen Test bei Movin Sports.</p></div><div className="mt-8 space-y-3">
          {faqs.map(([question, answer], index) => <details key={question} open={index === 0 || undefined} className="group card-base px-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-bold text-secondary marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">{question}<ChevronDown className="size-5 shrink-0 group-open:rotate-180" aria-hidden="true" /></summary><p className="border-t border-border py-4 text-sm leading-relaxed">{answer}</p></details>)}
        </div></div>
      </section>

      <section id="kontakt" className="scroll-mt-24 bg-gradient-to-br from-mint/60 to-blue-tint/70 py-12 md:py-16 dark:from-primary/10 dark:to-secondary/20">
        <div className="container-custom">
          <h2>Kontakt</h2>
          <p className="mt-3 max-w-3xl">Movin Sports ist das Testangebot von MOVIN Physiotherapie: messen, verstehen, gezielt zurück in Alltag, Beruf und Sport.</p>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
            <SportsInquiryForm options={inquiryOptions} test={inquiryTest} onTestChange={setInquiryTest} />
            <div className="min-w-0">
              <h3 className="text-xl">Testorte</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {locations.map((item) => (
                  <article key={item.name} className="card-base p-5 sm:p-6">
                    <h3 className="flex items-center gap-2 text-xl"><MapPin className="size-5 shrink-0 text-primary-hover dark:text-primary-light" aria-hidden="true" />{item.name}</h3>
                    <p className="mt-2 text-sm">{item.address}</p>
                    <p className="mt-3 text-sm font-semibold">{item.offer}</p>
                    <div className="mt-4 space-y-3 text-sm">
                      <a className="flex items-center gap-2 font-semibold text-secondary underline hover:text-primary dark:text-primary-light" href={'tel:' + item.tel}><Phone className="size-4 shrink-0" aria-hidden="true" />{item.phone}</a>
                      <Link to={item.path} className="inline-flex items-center gap-1 underline">Zum Standort <ArrowRight className="size-4" aria-hidden="true" /></Link>
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <Link className="font-semibold underline" to="/leistungen/sportphysiotherapie/">Sportphysiotherapie</Link>
                <Link className="font-semibold underline" to="/">Zur MOVIN Startseite →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-footer-gradient py-14 text-white md:py-18">
        <div className="container-custom text-center"><h2 className="text-white">Bereit für deinen nächsten Schritt?</h2><p className="mx-auto mt-4 max-w-xl text-white/90">Frag deinen Test über das Anfrageformular, an der Rezeption oder telefonisch an. Wir sagen dir, welcher Test gerade zu dir passt.</p><a href="#kontakt" className="btn-primary mt-7 gap-2">Jetzt Termin anfragen <ArrowRight className="size-4" aria-hidden="true" /></a></div>
      </section>
    </>
  );
}

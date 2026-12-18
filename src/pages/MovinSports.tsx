import { useEffect } from 'react';
import { Link } from 'react-router';
import { Activity, ArrowRight, CheckCircle2, ChevronDown, ClipboardCheck, Dumbbell, Footprints, Mail, MapPin, Phone, Target, Users } from 'lucide-react';
import SEO from '../components/seo/SEO';

const tests = [
  { title: 'MOVIN Check', goal: 'Return to Walk und Work', description: 'Du willst nach einer Operation oder Verletzung wieder sicher gehen, Treppen steigen oder arbeiten. Wir messen Kraft beider Seiten, Beweglichkeit, Gleichgewicht und eine für dich wichtige Alltagsbewegung.', duration: '30 Minuten', location: 'Lorettoberg und Mooswald', price: 60, icon: Footprints },
  { title: 'Verlaufstest', goal: 'Return to Run', description: 'Du bist mitten in der Reha und willst wissen, wie weit du beim Laufen und Springen bist. Wir messen Kraft beider Seiten, Beweglichkeit, Gleichgewicht und deine Beinachse im Video.', duration: '45 Minuten', location: 'Lorettoberg und Mooswald', price: 90, icon: Activity },
  { title: 'Return to Sport Test', goal: 'Return to Sport', description: 'Du willst wieder voll ins Training einsteigen. Wir messen Kraft, Sprungtests, Sprungkraft auf Messplatten und wie sicher du dich fühlst.', duration: '90 Minuten', location: 'Lorettoberg und Mooswald', price: 200, icon: Dumbbell },
  { title: 'Return to Competition Test', goal: 'Return to Competition', description: 'Du willst wissen, wie belastbar du unter Wettkampfbedingungen bist. Wir messen Sprünge unter Ermüdung, Sprint und Reaktion auf dem Skillcourt, auch mit Ablenkung wie im Spiel.', duration: '90 Minuten', location: 'Mooswald', price: 250, icon: Target },
];

const stages = [
  ['Return to Walk', 'Sicher gehen und Treppen steigen', 'MOVIN Check'],
  ['Return to Work', 'Im Beruf belastbar sein', 'MOVIN Check'],
  ['Return to Run', 'Wieder laufen und springen', 'Verlaufstest'],
  ['Return to Sport', 'Ins volle Training zurückkehren', 'RTS Test'],
  ['Return to Competition', 'Für den Wettkampf bereit sein', 'RTC Test'],
];

const audiences = [
  { title: 'Alltag und Beruf', text: 'Nach Knie- oder Hüftprothese, bei Arthrose, nach einem Bruch oder mit Rückenbeschwerden im Job. Du willst wissen, wie belastbar du im Alltag und bei der Arbeit bist.', tags: 'Return to Walk · Return to Work', image: '/images/standorte/mooswald/mooswald-gallery-3.webp', alt: 'Medizinisches Training an einem Kraftgerät im Mooswald' },
  { title: 'Nach OP oder Verletzung', text: 'Kreuzband, Meniskus, Sprunggelenk, Oberschenkel, Leiste oder Schulter. Wir begleiten dich mit Zwischentests bis zurück in Training und Wettkampf.', tags: 'Return to Run · Return to Sport · Return to Competition', image: '/images/training/skillcourt-reha-stability-test-mann.webp', alt: 'Stabilitätstest auf dem Skillcourt' },
  { title: 'Teams und Vereine', text: 'Der Team Check zeigt in rund 15 Minuten pro Person, wo Ihr Team steht. Am Mooswald, zum Beispiel vor der Saison oder in der Pause.', tags: 'Team Check · Preis auf Anfrage', image: '/images/training/skillcourt-dual-task-mann-original.webp', alt: 'Athlet beim Reaktionstraining auf dem Skillcourt' },
];

const measurements = [
  ['Kraft', 'Fixiert gemessen, beide Seiten im Vergleich'],
  ['Sprungkraft', 'Sprunghöhe und Landung auf Kraftmessplatten'],
  ['Gleichgewicht', 'Im Stand und in Bewegung'],
  ['Beweglichkeit', 'Deiner betroffenen Region'],
  ['Sprint und Reaktion', 'Tempo und Entscheidungen wie im Spiel, Skillcourt am Mooswald'],
  ['Dein Gefühl', 'Wie sicher du dich für die Rückkehr fühlst, per Fragebogen'],
];

const report = [
  ['Kraft Oberschenkel vorne', 94],
  ['Kraft Oberschenkel hinten', 87],
  ['Sprunghöhe einbeinig', 92],
  ['Hop-Tests', 95],
  ['Gleichgewicht', 97],
] as const;

const steps = [
  ['Termin anfragen', 'An der Rezeption deines Standorts, telefonisch oder per Mail. Wir sagen dir, welcher Test gerade passt. Die Tests laufen in festen Testwochen.'],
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
  ['Wer zahlt die Tests?', 'Die Tests sind Selbstzahlerleistungen. Private Krankenversicherungen erstatten manchmal einen Teil. Frag am besten vorher bei deiner Versicherung nach. Mit Privatrezept rechnen wir entsprechend ab.'],
  ['Brauche ich eine Verordnung?', 'Nein, du kannst jeden Test auch ohne Verordnung anfragen. Nach einer Operation sprechen wir den Zeitpunkt gern mit deiner Ärztin oder deinem Arzt ab.'],
  ['Wann ist der richtige Zeitpunkt?', 'Das hängt von deiner Verletzung, deiner Heilung und deinen Zielen ab. Nach einer Kreuzband-OP kann ein Verlaufstest etwa ab Woche 12 und eine erste Return-to-Sport-Testung ab Monat 6 infrage kommen. Den individuellen Zeitpunkt stimmen wir mit dir und deinem Behandlungsteam ab. Die Testung allein ist keine Freigabe zur Rückkehr in den Sport.'],
  ['Was passiert, wenn ich noch nicht grün bin?', 'Du bekommst drei Trainingsschwerpunkte. Je nach Verlauf planen wir einen erneuten Test in zwei bis vier Wochen.'],
  ['Ersetzt der Test die ärztliche Freigabe?', 'Nein. Der Test liefert Messwerte für eine gemeinsame Entscheidung mit deinem Behandlungsteam und deiner Ärztin oder deinem Arzt.'],
  ['Wo finden die Tests statt?', 'MOVIN Check, Verlaufstest und Return to Sport Test bieten wir am Lorettoberg und am Mooswald an, jeweils in festen Testwochen. Return to Competition und Team Check finden am Mooswald statt. Dort steht der Skillcourt.'],
  ['Was passiert mit meinen Daten?', 'Deine Messwerte speichern wir unter einem Kürzel. Die Zuordnung kennt nur deine Praxis.'],
];

const locations = [
  { name: 'Lorettoberg', address: 'Mercystraße 14, 79100 Freiburg', offer: 'MOVIN Check, Verlaufstest und Return to Sport Test', phone: '+49 761 707 33 66', tel: '+497617073366', email: 'kontakt@movin-freiburg.de', path: '/standorte/physiotherapie-freiburg-lorettoberg/' },
  { name: 'Mooswald', address: 'Wirthstraße 9, 79110 Freiburg', offer: 'Alle vier Tests und Team Check mit Skillcourt', phone: '+49 761 707 33 77', tel: '+497617073377', email: 'physiotherapie.mooswald@movin-freiburg.de', path: '/standorte/physiotherapie-freiburg-mooswald/' },
];

export default function MovinSports() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, []);

  return (
    <>
      <SEO title="MOVIN Sports | Return to Sport Tests in Freiburg" description="MOVIN Sports begleitet dich mit vier physiotherapeutischen Tests zurück in Alltag, Beruf und Sport. Tests und Preise am Lorettoberg und Mooswald." canonical={window.location.origin + '/training/movin-sports/'} appendSiteName={false} noindex />
      <section className="relative overflow-hidden bg-[#0a0f4d] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_15%,rgba(0,194,203,0.27),transparent_58%)]" aria-hidden="true" />
        <div className="container-custom relative grid items-center gap-8 py-12 md:py-18 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="min-w-0">
            <Link to="/training/" className="mb-6 inline-flex min-h-9 items-center gap-2 text-sm text-white/80 hover:text-white">Training <span aria-hidden="true">/</span> MOVIN Sports</Link>
            <img src="/images/sports/movin-sports-logo-negativ.webp" width="720" height="257" alt="MOVIN Sports" className="mb-7 h-auto w-44 sm:w-56" fetchPriority="high" />
            <h1 className="max-w-[17ch] text-[clamp(2.15rem,4.7vw,4.6rem)] leading-[1.07] text-white">Return to Sport <span className="text-gradient-teal-mint">in Freiburg.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">Zurück in Alltag, Beruf und Sport mit klaren Messwerten. Nach einer Operation oder Verletzung messen wir Kraft, Sprungkraft, Gleichgewicht und Beweglichkeit. Du bekommst einen verständlichen Bericht mit Ampel und konkreten nächsten Schritten.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#tests" className="btn-primary gap-2">Tests und Preise <ArrowRight className="size-4" aria-hidden="true" /></a>
              <a href="#teams" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">Für Teams und Vereine</a>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-white/15 bg-white/10 p-4 shadow-xl backdrop-blur-sm sm:p-6">
            <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">Dein Weg zurück in fünf Stufen</h2>
            <ol className="space-y-2.5">
              {stages.map(([title, detail, test], index) => (
                <li key={title} className="flex items-start gap-3 rounded-xl bg-white/[0.09] p-3 sm:items-center sm:p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#B4DFBB] text-sm font-bold text-[#0a0f4d]">{index + 1}</span>
                  <div className="min-w-0 flex-1"><strong className="block text-white">{title}</strong><span className="block text-sm leading-snug text-white/75">{detail}</span><a href="#tests" className="mt-1 inline-block text-xs font-semibold text-[#B4DFBB] underline sm:hidden">{test}</a></div>
                  <a href="#tests" className="hidden shrink-0 text-xs font-semibold text-[#B4DFBB] underline sm:inline">{test}</a>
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
          {[['fuer-wen', 'Für wen'], ['tests', 'Tests und Preise'], ['messung', 'Messwerte'], ['ablauf', 'Ablauf'], ['teams', 'Teams'], ['faq', 'FAQ'], ['kontakt', 'Kontakt']].map(([id, label]) => <a key={id} href={'#' + id} className="inline-flex min-h-10 items-center text-sm font-semibold text-secondary hover:text-primary hover:underline dark:text-white">{label}</a>)}
        </div>
      </nav>

      <section id="fuer-wen" className="section-padding scroll-mt-24 bg-white dark:bg-[#070913]">
        <div className="container-custom">
          <h2>Ein Angebot, drei Wege zurück</h2>
          <p className="mt-3 max-w-3xl">Die Messungen richten sich nach deinem persönlichen Ziel. Je nach Test stehen unterschiedliche Geräte an unseren Standorten zur Verfügung.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {audiences.map(item => (
              <article key={item.title} className="card-base overflow-hidden">
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
                <div className="p-5 sm:p-6"><h3 className="text-xl">{item.title}</h3><p className="mt-3 text-sm leading-relaxed">{item.text}</p><p className="mt-4 text-sm font-semibold text-[#08747a] dark:text-primary-light">{item.tags}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tests" className="section-padding scroll-mt-24 border-y border-border bg-light">
        <div className="container-custom">
          <h2>Vier Tests für deinen nächsten Schritt</h2>
          <p className="mt-3 max-w-3xl">Test, Auswertung und dein persönlicher Bericht sind im Preis enthalten.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {tests.map(({ title, goal, description, duration, location, price, icon: Icon }) => (
              <article key={title} className="card-base flex flex-col p-5 sm:p-6">
                <Icon aria-hidden="true" className="mb-4 size-8 text-[#08747a] dark:text-primary-light" />
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#08747a] dark:text-primary-light">{goal}</p>
                <h3 className="text-xl leading-tight">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed">{description}</p>
                <dl className="mt-5 space-y-3 border-t border-border pt-4 text-sm"><div><dt className="font-semibold">Dauer</dt><dd>{duration}</dd></div><div><dt className="font-semibold">Testort</dt><dd>{location}</dd></div></dl>
                <div className="mt-5 flex flex-wrap items-baseline gap-2"><strong className="text-3xl font-bold text-secondary dark:text-white">{price} €</strong><span className="text-xs">inkl. Auswertung</span></div>
                <a href="#kontakt" className="btn-outline mt-4 gap-1 px-4 py-2.5 text-sm">Test anfragen <ArrowRight className="size-4 shrink-0" aria-hidden="true" /></a>
              </article>
            ))}
          </div>
          <article className="mt-6 grid items-center gap-5 rounded-3xl bg-gradient-to-br from-mint/80 to-blue-tint/80 p-6 sm:grid-cols-[1fr_auto] sm:p-8 dark:from-primary/15 dark:to-secondary/30">
            <div><p className="text-sm font-bold text-[#08747a] dark:text-primary-light">Paket Comeback</p><h3 className="mt-2 text-2xl">Die ganze Rückkehr in den Sport begleitet</h3><p className="mt-3 max-w-3xl">4 Termine: 2 Verlaufstests, Return to Sport Test und Return to Competition Test. Typisch nach einer Kreuzband-OP. Du sparst 110 € gegenüber den Einzelpreisen.</p></div>
            <div className="text-secondary dark:text-white sm:text-right"><strong className="block text-4xl font-black">520 €</strong><p className="mt-1 text-sm">statt <s>630 €</s></p><a href="#kontakt" className="btn-secondary mt-3 px-5 py-2.5 text-sm">Paket anfragen</a></div>
          </article>
          <p className="mt-4 text-sm">Endpreise inkl. MwSt., Stand 02.11.2026. Selbstzahlerleistung, mit Privatrezept rechnen wir entsprechend ab. Team Check für Vereine auf Anfrage.</p>
        </div>
      </section>

      <section id="messung" className="section-padding scroll-mt-24 bg-[#0a0f4d] text-white">
        <div className="container-custom grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div><h2 className="text-white">Was wir messen</h2><p className="mt-3 text-white/85">Wir vergleichen beide Seiten. Dadurch kannst du deine Belastbarkeit und die Entwicklung im Verlauf besser einordnen.</p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {measurements.map(([title, text]) => <div key={title} className="rounded-2xl border border-white/15 bg-white/[0.08] p-4"><dt className="font-bold text-[#B4DFBB]">{title}</dt><dd className="mt-1 text-sm text-white/85">{text}</dd></div>)}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-white/80">Eine Kohortenstudie nach Kreuzbandrekonstruktion fand einen Zusammenhang zwischen späterer Rückkehr zum Sport, symmetrischerer Oberschenkelkraft und geringerer Wiederverletzungsrate. <a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/27162233/" target="_blank" rel="noopener noreferrer">Grindem et al., British Journal of Sports Medicine (2016)</a>.</p>
          </div>
          <figure className="min-w-0 rounded-3xl bg-white p-5 text-[#0a0f4d] shadow-xl sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4"><div><h3 className="text-xl text-[#0a0f4d]">Dein Beispielbericht</h3><p className="mt-1 text-sm text-slate-600">Return to Sport Test · Knie rechts · MS-0000-3</p></div><span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">Ampel: Gelb</span></div>
            <dl className="mt-5 space-y-5">
              {report.map(([label, value]) => <div key={label}><div className="mb-1 flex items-baseline justify-between gap-2 text-sm"><dt className="font-medium">{label}</dt><dd className="font-bold">{value} %</dd></div><div className="relative h-2.5 rounded-full bg-slate-100" aria-hidden="true"><div className={'h-full rounded-full ' + (value < 90 ? 'bg-amber-400' : 'bg-[#00a8af]')} style={{ width: value + '%' }} /><div className="absolute -top-1 bottom-[-4px] left-[90%] border-l-2 border-[#0a0f4d]" /></div></div>)}
            </dl>
            <div className="mt-6 rounded-xl bg-[#e6f1f3] p-4"><strong>Deine drei Schwerpunkte</strong><p className="mt-1 text-sm text-[#0a0f4d]">Kraft Oberschenkel hinten, Landung nach einbeinigem Sprung, Sprint mit Richtungswechsel. Nächster Test in 3 Wochen.</p></div>
            <figcaption className="mt-4 text-xs leading-relaxed text-slate-600">Beispielbericht mit fiktiven Werten. Prozent = betroffene Seite im Verhältnis zur gesunden. Der Strich markiert beispielhaft 90 %.</figcaption>
          </figure>
        </div>
      </section>

      <section id="ablauf" className="section-padding scroll-mt-24 bg-light">
        <div className="container-custom">
          <h2>In vier Schritten zu deinem Ergebnis</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], index) => <article key={title} className="card-base p-5 sm:p-6"><span className="mb-4 grid size-11 place-items-center rounded-full bg-mint text-lg font-bold text-secondary dark:bg-primary/20 dark:text-primary-light">{index + 1}</span><h3 className="text-xl">{title}</h3><p className="mt-3 text-sm leading-relaxed">{text}</p></article>)}
          </div>
          <div id="fragebogen" className="mt-7 flex scroll-mt-24 flex-col items-start gap-4 rounded-3xl border border-primary/20 bg-white p-6 sm:flex-row sm:items-center dark:bg-[#0d122b]">
            <ClipboardCheck className="size-9 shrink-0 text-[#08747a] dark:text-primary-light" aria-hidden="true" />
            <div className="flex-1"><h3 className="text-xl">Dein Fragebogen vor dem Test</h3><p className="mt-2 text-sm">Bitte füll den Fragebogen vor deinem Termin aus. Der passende Link steht in deiner Terminbestätigung. Bei Fragen hilft dir deine Praxis weiter.</p></div><a href="#kontakt" className="btn-outline shrink-0 px-5 py-2.5 text-sm">Praxis kontaktieren</a>
          </div>
        </div>
      </section>

      <section id="teams" className="section-padding scroll-mt-24 bg-white dark:bg-[#070913]">
        <div className="container-custom grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div><Users className="mb-4 size-9 text-[#08747a] dark:text-primary-light" aria-hidden="true" /><h2>Team Check für Vereine</h2><p className="mt-4">Wir testen Ihre Mannschaft mit denselben Messgeräten wie unsere Patient:innen. Sie bekommen eine Übersicht für das Trainerteam und für jede Spielerin und jeden Spieler einen eigenen Bericht.</p>
            <h3 className="mt-7 text-xl">Bereits im Einsatz bei</h3><div className="mt-4 flex flex-wrap items-center gap-4">
              <a href="https://www.ehcf.de/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-border bg-white p-4"><img src="/images/partner-logos/logo-ehc-freiburg.png" alt="EHC Freiburg" className="h-14 w-24 object-contain" loading="lazy" /></a>
              <a href="https://redsparrows.de/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-border bg-white p-4"><img src="/images/partner-logos/logo-red-sparrows.png" alt="Red Sparrows Freiburg" className="h-14 w-24 object-contain" loading="lazy" /></a>
            </div>
          </div>
          <article className="card-base p-6 sm:p-8"><h3 className="text-2xl">So läuft der Team Check</h3><div className="mt-5 grid gap-3 sm:grid-cols-3"><div className="rounded-xl bg-light p-3"><strong>ca. 15 Min.</strong><p className="text-sm">pro Person</p></div><div className="rounded-xl bg-light p-3"><strong>Mooswald</strong><p className="text-sm">mit Skillcourt</p></div><div className="rounded-xl bg-light p-3"><strong>Auf Anfrage</strong><p className="text-sm">Preis je Teamgröße</p></div></div>
            <ul className="mt-6 space-y-3">{teamChecks.map(check => <li key={check} className="flex items-start gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#08747a] dark:text-primary-light" aria-hidden="true" />{check}</li>)}</ul><a href="#kontakt" className="btn-secondary mt-6 gap-2">Team Check anfragen <ArrowRight className="size-4" aria-hidden="true" /></a>
          </article>
        </div>
      </section>

      <section id="faq" className="section-padding scroll-mt-24 border-t border-border bg-light">
        <div className="container-custom max-w-4xl"><h2 className="text-center">Häufig gestellte Fragen</h2><div className="mt-8 space-y-3">
          {faqs.map(([question, answer]) => <details key={question} className="group card-base px-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-bold text-secondary marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">{question}<ChevronDown className="size-5 shrink-0 group-open:rotate-180" aria-hidden="true" /></summary><p className="border-t border-border py-4 text-sm leading-relaxed">{answer}</p></details>)}
        </div></div>
      </section>

      <section id="kontakt" className="scroll-mt-24 bg-gradient-to-br from-mint/60 to-blue-tint/70 py-12 md:py-16 dark:from-primary/10 dark:to-secondary/20">
        <div className="container-custom"><h2>Dein Test vor Ort</h2><p className="mt-3">Frag an der Rezeption, telefonisch oder per E-Mail an. Wir finden gemeinsam den passenden Test.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {locations.map(item => <article key={item.name} className="card-base p-5 sm:p-6"><h3 className="flex items-center gap-2 text-xl"><MapPin className="size-5 shrink-0 text-[#08747a] dark:text-primary-light" aria-hidden="true" />{item.name}</h3><p className="mt-2 text-sm">{item.address}</p><p className="mt-3 text-sm font-semibold">{item.offer}</p><div className="mt-4 space-y-3 text-sm"><a className="flex items-center gap-2 font-semibold text-[#08747a] underline dark:text-primary-light" href={'tel:' + item.tel}><Phone className="size-4 shrink-0" aria-hidden="true" />{item.phone}</a><a className="flex items-start gap-2 break-all font-semibold text-[#08747a] underline dark:text-primary-light" href={'mailto:' + item.email + '?subject=MOVIN%20Sports%20Anfrage'}><Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{item.email}</a><Link to={item.path} className="inline-flex items-center gap-1 underline">Zum Standort <ArrowRight className="size-4" aria-hidden="true" /></Link></div></article>)}
          </div>
          <p className="mt-5 text-sm">Ergänzende Behandlungsmöglichkeiten findest du unter <Link className="font-semibold underline" to="/leistungen/sportphysiotherapie/">Sportphysiotherapie</Link> und <Link className="font-semibold underline" to="/training/">Training</Link>.</p>
        </div>
      </section>

      <section className="cta-footer-gradient py-14 text-white md:py-18">
        <div className="container-custom text-center"><h2 className="text-white">Bereit für deinen nächsten Schritt?</h2><p className="mx-auto mt-4 max-w-xl text-white/90">Finde heraus, welcher Test zu deinem Ziel passt. Wir beraten dich gerne.</p><a href="#kontakt" className="btn-primary mt-7 gap-2">Jetzt Termin anfragen <ArrowRight className="size-4" aria-hidden="true" /></a></div>
      </section>
    </>
  );
}

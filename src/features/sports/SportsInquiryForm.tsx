import { useId, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import TurnstileWidget from '../../components/security/TurnstileWidget';
import { sportsInquiryEnabled } from './preview';

export type SportsInquiryOption = {
  id: string;
  title: string;
  mooswaldOnly?: boolean;
};

const fieldClass = 'mt-1 min-h-11 w-full min-w-0 rounded-xl border border-border bg-light px-3 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-primary';
const labelClass = 'block min-w-0 text-sm font-semibold text-secondary dark:text-white';

export default function SportsInquiryForm({ options, test, onTestChange }: {
  options: SportsInquiryOption[];
  test: string;
  onTestChange: (value: string) => void;
}) {
  const titleId = useId();
  const consentId = useId();
  const [preferredLocation, setPreferredLocation] = useState('');
  const mooswaldOnly = options.find((option) => option.id === test)?.mooswaldOnly === true;
  const location = mooswaldOnly ? 'mooswald' : preferredLocation;
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);
  const formStartedAt = useRef(Date.now());

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sportsInquiryEnabled) {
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
      const response = await fetch('/api/send-sports.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          test,
          standort: location,
          name: values.get('name'),
          email: values.get('email'),
          phone: values.get('phone') ?? '',
          message: values.get('message') ?? '',
          privacyAccepted: values.get('privacyAccepted') === 'on',
          _website: values.get('_website') ?? '',
          turnstileToken,
          _formElapsedMs: Date.now() - formStartedAt.current,
        }),
      });

      if (!response.ok) {
        const messages: Record<number, string> = {
          400: 'Bitte prüfe deine Angaben und versuche es erneut.',
          403: 'Die Sicherheitsprüfung ist fehlgeschlagen. Bitte versuche es erneut.',
          409: 'Diese Anfrage wurde bereits übermittelt.',
          429: 'Es wurden zu viele Anfragen gesendet. Bitte warte einige Minuten.',
        };
        throw new Error(messages[response.status] ?? 'Deine Anfrage konnte gerade nicht gesendet werden. Bitte versuche es später erneut oder ruf uns an.');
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

  function newInquiry() {
    setSubmitted(false);
    setSubmitError('');
    setTurnstileToken('');
    setTurnstileKey((key) => key + 1);
    formStartedAt.current = Date.now();
  }

  return (
    <section aria-labelledby={titleId} className="card-base min-w-0 p-5 sm:p-8">
      <h3 id={titleId} className="text-2xl">Test anfragen</h3>
      {submitted ? (
        <div className="mt-5 rounded-2xl bg-primary/10 p-5" role="status">
          <CheckCircle2 className="mb-3 size-7 text-primary-hover dark:text-primary-light" aria-hidden="true" />
          <p className="font-bold text-secondary dark:text-white">{sportsInquiryEnabled ? 'Vielen Dank für deine Anfrage!' : 'Test erfolgreich.'}</p>
          <p className="mt-2 text-sm">{sportsInquiryEnabled
            ? 'Dein ausgewählter Standort erhält deine Anfrage und meldet sich bei dir zur Terminabstimmung.'
            : 'In der Vorschau wurde der E-Mail-Versand simuliert. Deine Angaben wurden nicht versendet.'}</p>
          <button type="button" className="btn-outline mt-4 w-full px-4 py-2.5 text-sm sm:w-auto" onClick={newInquiry}>Weitere Anfrage stellen</button>
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm">Wähle deinen gewünschten Test und Standort. Wir melden uns bei dir zur Terminabstimmung.</p>
          {!sportsInquiryEnabled && (
            <p className="mt-4 rounded-xl bg-primary/10 p-3 text-xs font-medium text-secondary dark:text-white">
              Vorschau des Formulars. Verwende zum Testen bitte Beispieldaten. Der E-Mail-Versand wird simuliert.
            </p>
          )}
          <form onSubmit={submitInquiry} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>
                Gewünschter Test
                <select className={fieldClass} value={test} onChange={(event) => onTestChange(event.target.value)} required>
                  {options.map((option) => <option key={option.id} value={option.id}>{option.title}</option>)}
                </select>
              </label>
              <label className={labelClass}>
                Standort
                <select className={fieldClass} value={location} onChange={(event) => setPreferredLocation(event.target.value)} required>
                  {!mooswaldOnly && <option value="">Standort auswählen</option>}
                  {!mooswaldOnly && <option value="lorettoberg">Lorettoberg</option>}
                  <option value="mooswald">Mooswald</option>
                </select>
                {mooswaldOnly && <span className="mt-1 block text-xs font-normal text-slate-600 dark:text-slate-300">Dieser Test findet am Mooswald statt.</span>}
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>
                Name
                <input name="name" autoComplete={sportsInquiryEnabled ? 'name' : 'off'} maxLength={160} required className={fieldClass} />
              </label>
              <label className={labelClass}>
                E-Mail-Adresse
                <input name="email" type="email" autoComplete={sportsInquiryEnabled ? 'email' : 'off'} maxLength={254} required className={fieldClass} />
              </label>
            </div>
            <label className={labelClass}>
              Telefon (optional)
              <input name="phone" type="tel" autoComplete={sportsInquiryEnabled ? 'tel' : 'off'} maxLength={80} className={fieldClass} />
            </label>
            <label className={labelClass}>
              Nachricht (optional)
              <textarea name="message" rows={3} maxLength={2000} className={fieldClass} placeholder="Z. B. gewünschter Termin oder Teamgröße" />
            </label>
            <div className="hidden" aria-hidden="true">
              <input name="_website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="flex items-start gap-2 text-sm">
              <input id={consentId} name="privacyAccepted" type="checkbox" required className="mt-1 size-4 shrink-0 accent-primary" />
              <label htmlFor={consentId}>
                Ich habe die <a href="/datenschutz/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu.
              </label>
            </div>
            {sportsInquiryEnabled && <TurnstileWidget key={turnstileKey} action="sports" size="compact" onTokenChange={setTurnstileToken} />}
            {submitError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>}
            <button type="submit" className="btn-primary w-full gap-2 disabled:cursor-not-allowed disabled:opacity-70" disabled={isSubmitting || (sportsInquiryEnabled && !turnstileToken)}>
              {isSubmitting ? 'Wird gesendet …' : sportsInquiryEnabled ? 'Anfrage senden' : 'Anfrage testen'}
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </button>
          </form>
        </>
      )}
    </section>
  );
}

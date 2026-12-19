import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { ArrowDownToLine, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { booklet } from './akademie-data.json';
import coverUrl from './movin-akademie-programmheft-cover.jpg?url';
import pdfUrl from './movin-akademie-programmheft.pdf?url';

const pageImages = import.meta.glob<string>('./programmheft/seite-*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
});
const spreadMediaQuery = '(min-width: 768px)';

function pageImage(page: number) {
  if (page === 1) return coverUrl;
  return pageImages['./programmheft/seite-' + String(page).padStart(2, '0') + '.jpg'];
}

export default function AcademyBooklet() {
  const [page, setPage] = useState(1);
  const [useSpreads, setUseSpreads] = useState(() => window.matchMedia(spreadMediaQuery).matches);
  const [zoomPage, setZoomPage] = useState<number | null>(null);
  const zoomDialog = useRef<HTMLDialogElement>(null);
  const touchOrigin = useRef<{ x: number; y: number; page: number | null } | null>(null);
  const lastSwipe = useRef(-Infinity);

  useEffect(() => {
    const mediaQuery = window.matchMedia(spreadMediaQuery);
    const updateSpreads = () => setUseSpreads(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateSpreads);
    return () => mediaQuery.removeEventListener('change', updateSpreads);
  }, []);

  useEffect(() => {
    const dialog = zoomDialog.current;
    if (zoomPage !== null && dialog && !dialog.open) dialog.showModal();
  }, [zoomPage]);

  const lastPage = booklet.pageCount;
  const firstVisible = useSpreads && page > 1 ? page - (page % 2) : page;
  const lastVisible = useSpreads && firstVisible > 1 ? Math.min(lastPage, firstVisible + 1) : firstVisible;
  const visiblePages = firstVisible === lastVisible ? [firstVisible] : [firstVisible, lastVisible];

  function turnPage(direction: -1 | 1) {
    const next = direction === 1 ? lastVisible + 1 : firstVisible - 1;
    if (next >= 1 && next <= lastPage) setPage(next);
  }

  function handleReaderKeys(event: KeyboardEvent<HTMLElement>) {
    if (
      zoomPage !== null || event.altKey || event.ctrlKey || event.metaKey ||
      event.target instanceof HTMLSelectElement
    ) return;

    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      turnPage(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function startTouch(event: TouchEvent<HTMLDivElement>) {
    if (event.touches.length !== 1) {
      touchOrigin.current = null;
      return;
    }
    const touch = event.touches[0];
    const pageButton = event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>('[data-booklet-page]')
      : null;
    touchOrigin.current = {
      x: touch.clientX,
      y: touch.clientY,
      page: pageButton ? Number(pageButton.dataset.bookletPage) : null,
    };
  }

  function endTouch(event: TouchEvent<HTMLDivElement>) {
    const start = touchOrigin.current;
    const touch = event.changedTouches[0];
    touchOrigin.current = null;
    if (!start || !touch) return;

    const x = touch.clientX - start.x;
    const y = touch.clientY - start.y;
    if (Math.abs(x) > 48 && Math.abs(x) > 1.4 * Math.abs(y)) {
      lastSwipe.current = performance.now();
      turnPage(x < 0 ? 1 : -1);
    } else if (start.page !== null && Math.abs(x) < 10 && Math.abs(y) < 10) {
      setZoomPage(start.page);
    }
  }

  return (
    <section
      id="heft"
      aria-labelledby="academy-booklet-title"
      className="scroll-mt-24 border-y border-border bg-light py-12 md:py-18"
      onKeyDown={handleReaderKeys}
    >
      <div className="container-custom">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="academy-booklet-title">Das Programmheft zum Blättern</h2>
            <p className="mt-2 max-w-2xl">Alle 29 Module, Termine und Preise im originalen 32-seitigen Innenteil des Magazins 2027/2028. Wähle eine Seite aus, um sie zu vergrößern.</p>
          </div>
          <a href={pdfUrl} download="MOVIN_Akademie_Magazin_Innenteil_32S_216x303.pdf" className="btn-outline gap-2 px-5 py-2.5">
            <ArrowDownToLine aria-hidden="true" className="size-4" /> PDF herunterladen
          </a>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,18rem)]">
          <div className="card-base min-w-0 p-3 sm:p-5">
            <label className="mb-4 block text-sm font-bold text-secondary lg:hidden dark:text-white" htmlFor="booklet-contents-select">
              Inhaltsverzeichnis
              <select
                id="booklet-contents-select"
                className="mt-1 min-h-11 w-full rounded-xl border border-border bg-light px-3 text-sm text-secondary dark:text-white"
                value={booklet.contents.some((entry) => entry.page === page) ? page : ''}
                onChange={(event) => {
                  if (event.target.value) setPage(Number(event.target.value));
                }}
              >
                <option value="">Abschnitt auswählen</option>
                {booklet.contents.map((entry) => (
                  <option key={entry.page} value={entry.page}>{entry.title} · S. {entry.page}</option>
                ))}
              </select>
            </label>

            <div className="mb-4 flex items-center justify-between gap-2 sm:justify-center sm:gap-5">
              <button
                type="button"
                aria-label="Zurückblättern"
                disabled={firstVisible === 1}
                onClick={() => turnPage(-1)}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border text-secondary hover:bg-primary/10 disabled:pointer-events-none disabled:opacity-40 dark:text-white"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <p className="text-center text-sm font-semibold tabular-nums text-secondary dark:text-white" aria-live="polite">
                {firstVisible === lastVisible ? 'Seite ' + firstVisible : 'Seiten ' + firstVisible + '–' + lastVisible} von {lastPage}
              </p>
              <button
                type="button"
                aria-label="Weiterblättern"
                disabled={lastVisible === lastPage}
                onClick={() => turnPage(1)}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border text-secondary hover:bg-primary/10 disabled:pointer-events-none disabled:opacity-40 dark:text-white"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="flex min-w-0 justify-center gap-1 rounded-2xl bg-slate-100 p-2 sm:gap-2 sm:p-4 dark:bg-slate-900"
              style={{ touchAction: 'pan-y pinch-zoom' }}
              onTouchStart={startTouch}
              onTouchEnd={endTouch}
              onTouchCancel={() => { touchOrigin.current = null; }}
            >
              {visiblePages.map((visiblePage) => (
                <button
                  key={visiblePage}
                  type="button"
                  data-booklet-page={visiblePage}
                  aria-label={'Seite ' + visiblePage + ' vergrößern'}
                  className="group relative aspect-[999/1400] w-full min-w-0 max-w-[360px] cursor-zoom-in overflow-hidden rounded-sm bg-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  onClick={(event) => {
                    if (event.detail === 0 || performance.now() - lastSwipe.current > 350) setZoomPage(visiblePage);
                  }}
                >
                  <img
                    src={pageImage(visiblePage)}
                    alt=""
                    decoding="async"
                    draggable={false}
                    className="size-full select-none object-contain"
                  />
                  <span className="absolute bottom-2 right-2 grid size-8 place-items-center rounded-full bg-white/95 text-secondary shadow sm:size-9 dark:bg-slate-900 dark:text-white">
                    <Maximize2 aria-hidden="true" className="size-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <nav aria-label="Inhaltsverzeichnis des Programmhefts" className="card-base hidden p-5 lg:block">
            <h3 className="mb-2 text-lg">Inhaltsverzeichnis</h3>
            <ol>
              {booklet.contents.map((entry) => (
                <li key={entry.page} className="border-t border-border">
                  <button
                    type="button"
                    aria-current={page === entry.page ? 'page' : undefined}
                    className="flex min-h-10 w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-primary/10 aria-[current=page]:bg-primary/10 aria-[current=page]:font-semibold"
                    onClick={() => setPage(entry.page)}
                  >
                    <span>{entry.title}</span><span className="shrink-0 tabular-nums text-slate-600 dark:text-slate-300">{entry.page}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      <dialog
        ref={zoomDialog}
        onClose={() => setZoomPage(null)}
        aria-labelledby="booklet-zoom-title"
        className="m-auto w-[94%] max-w-[850px] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl backdrop:bg-[#0a0f4d]/75 dark:bg-slate-900"
      >
        {zoomPage !== null && (
          <>
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
              <h3 id="booklet-zoom-title" className="text-base sm:text-lg">Programmheft · Seite {zoomPage}</h3>
              <button
                type="button"
                aria-label="Vergrößerung schließen"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-light text-secondary hover:bg-primary/10 dark:text-white"
                onClick={() => zoomDialog.current?.close()}
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="max-h-[calc(85dvh-3.75rem)] overflow-auto bg-slate-100 dark:bg-slate-950">
              <img src={pageImage(zoomPage)} alt={'Programmheft Seite ' + zoomPage} className="mx-auto w-full min-w-[640px]" />
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

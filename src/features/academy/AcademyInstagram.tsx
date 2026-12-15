import { ArrowUpRight, Instagram, Play } from 'lucide-react';
import techniqueCover from './instagram/DguxshGu--Q.jpg';
import academyCover from './instagram/Dganqd_uzpT.jpg';
import contextCover from './instagram/DgYe6uvxrJQ.jpg';

const profileUrl = 'https://www.instagram.com/movin.akademie/';
const academyReels = [
  { id: 'DguxshGu--Q', title: 'Was macht gute Physiotherapie aus?', cover: techniqueCover },
  { id: 'Dganqd_uzpT', title: 'Wir sind die MOVIN Akademie', cover: academyCover },
  { id: 'DgYe6uvxrJQ', title: 'Kontextfaktoren in der Physiotherapie', cover: contextCover },
];

export default function AcademyInstagram() {
  return (
    <section id="instagram" aria-labelledby="academy-instagram-title" className="scroll-mt-32 border-t border-border bg-light py-14 md:py-18">
      <div className="container-custom">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h2 id="academy-instagram-title">
            Einblicke aus der <span className="text-gradient-teal-mint">Akademie</span>
          </h2>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#08747a] hover:underline dark:text-primary-light"
          >
            <Instagram aria-hidden="true" className="size-5" />
            @movin.akademie
          </a>
        </div>

        <ul className="grid gap-4 sm:grid-cols-3 md:gap-6">
          {academyReels.slice(0, 3).map((reel) => (
            <li key={reel.id} className="min-w-0">
              <a
                href={profileUrl + 'reel/' + reel.id + '/'}
                target="_blank"
                rel="noopener noreferrer"
                className="group card-base flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-light">
                  <img
                    src={reel.cover}
                    alt=""
                    width={640}
                    height={1136}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-[#0a0f4d]/85 text-white" aria-hidden="true">
                    <Play className="ml-0.5 size-4 fill-current" />
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-between gap-2 p-4 text-secondary dark:text-white">
                  <span className="text-sm font-bold md:text-base">{reel.title}<span className="sr-only"> auf Instagram ansehen</span></span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#08747a] dark:text-primary-light" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

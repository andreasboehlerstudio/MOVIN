import { useEffect, useState } from 'react';
import { ArrowUpRight, Instagram, Play } from 'lucide-react';
import { GdprEmbed } from '../../components/gdpr/GdprEmbed';
import {
  academyInstagramHandle,
  academyInstagramPostLimit,
  readAcademyInstagramFeed,
  type AcademyInstagramPost,
} from './academyInstagramFeed';
import techniqueCover from './instagram/DguxshGu--Q.jpg';
import academyCover from './instagram/Dganqd_uzpT.jpg';
import contextCover from './instagram/DgYe6uvxrJQ.jpg';

const profileUrl = 'https://www.instagram.com/' + academyInstagramHandle + '/';
const feedUrl: string | undefined = import.meta.env.VITE_ACADEMY_INSTAGRAM_FEED_URL?.trim();
const fallbackPosts: AcademyInstagramPost[] = [
  { id: 'DguxshGu--Q', title: 'Was macht gute Physiotherapie aus?', cover: techniqueCover, permalink: profileUrl + 'reel/DguxshGu--Q/', video: true },
  { id: 'Dganqd_uzpT', title: 'Wir sind die MOVIN Akademie', cover: academyCover, permalink: profileUrl + 'reel/Dganqd_uzpT/', video: true },
  { id: 'DgYe6uvxrJQ', title: 'Kontextfaktoren in der Physiotherapie', cover: contextCover, permalink: profileUrl + 'reel/DgYe6uvxrJQ/', video: true },
];

function PostCover({ post }: { post: AcademyInstagramPost }) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-mint">
      {post.cover && !unavailable ? (
        <img
          src={post.cover}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setUnavailable(true)}
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
        />
      ) : (
        <div className="grid h-full place-items-center text-[#08747a] dark:text-primary-light">
          <Instagram aria-hidden="true" className="size-10" />
        </div>
      )}
      {post.video && (
        <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-[#0a0f4d]/85 text-white" aria-hidden="true">
          <Play className="ml-0.5 size-4 fill-current" />
        </span>
      )}
    </div>
  );
}

function InstagramCards({ posts }: { posts: AcademyInstagramPost[] }) {
  if (!posts.length) return <p>Beiträge findest du direkt auf unserem Instagram-Profil.</p>;

  return (
    <ul className="grid gap-4 sm:grid-cols-3 md:gap-6">
      {posts.slice(0, academyInstagramPostLimit).map((post) => (
        <li key={post.id} className="min-w-0">
          <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="group card-base flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <PostCover key={post.cover} post={post} />
            <div className="flex flex-1 items-center justify-between gap-2 p-4 text-secondary dark:text-white">
              <span className="min-w-0 text-sm font-bold md:text-base">
                <span className="line-clamp-2 wrap-anywhere">{post.title}</span>
                <span className="sr-only"> auf Instagram ansehen</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#08747a] dark:text-primary-light" />
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

function AcademyInstagramFeed({ url }: { url: string }) {
  const [posts, setPosts] = useState(fallbackPosts);

  useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error('Instagram feed returned HTTP ' + response.status);
        const latestPosts = readAcademyInstagramFeed(await response.json());
        if (!controller.signal.aborted) setPosts(latestPosts);
      } catch (error) {
        if (!controller.signal.aborted) console.warn('Instagram feed for the MOVIN Academy could not be loaded.', error);
      }
    }

    void loadPosts();
    return () => controller.abort();
  }, [url]);

  return <InstagramCards posts={posts} />;
}

export default function AcademyInstagram() {
  const validFeed = feedUrl && /^https:\/\/feeds\.behold\.so\/[A-Za-z0-9_-]+\/?$/.test(feedUrl);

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
            @{academyInstagramHandle}
          </a>
        </div>
        {validFeed ? (
          <GdprEmbed category="marketing" provider="Instagram">
            <AcademyInstagramFeed url={feedUrl} />
          </GdprEmbed>
        ) : (
          <InstagramCards posts={fallbackPosts} />
        )}
      </div>
    </section>
  );
}

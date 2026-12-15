export const academyInstagramHandle = 'movin.akademie';
export const academyInstagramPostLimit = 3;

export interface AcademyInstagramPost {
  id: string;
  title: string;
  permalink: string;
  cover?: string;
  video: boolean;
}

interface BeholdPost {
  id: string;
  timestamp?: string;
  permalink: string;
  mediaType?: string;
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  caption?: string;
  prunedCaption?: string;
  sizes?: { medium?: { mediaUrl?: string } };
}

export function readAcademyInstagramFeed(response: unknown): AcademyInstagramPost[] {
  const feed = response as { username?: string; posts?: BeholdPost[] } | null;
  if (typeof feed?.username !== 'string' || feed.username.toLowerCase() !== academyInstagramHandle || !Array.isArray(feed.posts)) {
    throw new Error('Instagram feed does not match the MOVIN Academy profile.');
  }

  return feed.posts
    .filter((post) => typeof post?.id === 'string' && typeof post.permalink === 'string' && /^https:\/\/(www\.)?instagram\.com\//i.test(post.permalink))
    .sort((a, b) => (Date.parse(b.timestamp ?? '') || 0) - (Date.parse(a.timestamp ?? '') || 0))
    .slice(0, academyInstagramPostLimit)
    .map((post) => {
      const video = post.mediaType === 'VIDEO';
      const cover = post.sizes?.medium?.mediaUrl || post.thumbnailUrl || (video ? undefined : post.mediaUrl);
      const caption = [post.prunedCaption, post.caption].find((text) => typeof text === 'string' && text.trim());
      return {
        id: post.id,
        title: caption?.trim() || 'Einblick aus der MOVIN Akademie',
        permalink: post.permalink,
        cover: typeof cover === 'string' && cover.startsWith('https://') ? cover : undefined,
        video,
      };
    });
}

export type StreamItem = {
  id: string;
  title: string;
  url: string;
  thumbnail: string | null;
};

const STREAMS_URL = 'https://www.youtube.com/@deibisromerolocutor/streams';
const WATCH_URL = 'https://www.youtube.com/watch?v=';

const FALLBACK_STREAMS: StreamItem[] = [
  {
    id: 'canal-streams',
    title: 'Ver todos los streams en el canal oficial',
    url: STREAMS_URL,
    thumbnail: null,
  },
  {
    id: 'canal-home',
    title: 'Canal de Deibis Romero en YouTube',
    url: 'https://www.youtube.com/@deibisromerolocutor',
    thumbnail: null,
  },
];

/** Used as the hero portrait, so it is kept out of the stream grid to avoid showing it twice. */
const HERO_VIDEO_ID = 'GH0K4hpcphc';

const THUMBNAIL_SIZES = ['maxresdefault', 'sddefault'] as const;

/** Prefers the largest real thumbnail; returns null rather than a stretched small one. */
async function bestThumbnail(videoId: string): Promise<string | null> {
  for (const size of THUMBNAIL_SIZES) {
    const url = `https://i.ytimg.com/vi/${videoId}/${size}.jpg`;
    try {
      const head = await fetch(url, { method: 'HEAD', next: { revalidate: 86400 } });
      if (head.ok) {
        return url;
      }
    } catch {
      /* try the next size */
    }
  }
  return null;
}

function decodeTitle(value: string) {
  return value
    .replace(/\\u0026/g, '&')
    .replace(/\\u003c/g, '<')
    .replace(/\\u003e/g, '>')
    .replace(/\\"/g, '"')
    .replace(/\\n/g, ' ')
    .trim();
}

type StreamOptions = {
  /** Keeps only videos whose title matches, e.g. the daily news show. */
  titleFilter?: RegExp;
};

export async function getTopStreams(
  limit = 6,
  { titleFilter }: StreamOptions = {},
): Promise<StreamItem[]> {
  try {
    const response = await fetch(STREAMS_URL, {
      next: { revalidate: 1800 },
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
    });

    if (!response.ok) {
      return FALLBACK_STREAMS;
    }

    const html = await response.text();
    const seen = new Set<string>();
    const items: StreamItem[] = [];

    const push = (videoId: string, rawTitle: string) => {
      const title = decodeTitle(rawTitle);
      if (
        videoId === HERO_VIDEO_ID ||
        seen.has(videoId) ||
        items.length >= limit ||
        (titleFilter && !titleFilter.test(title))
      ) {
        return;
      }
      seen.add(videoId);
      items.push({
        id: videoId,
        title,
        url: `${WATCH_URL}${videoId}`,
        thumbnail: null,
      });
    };

    // Current YouTube layout: each video is a lockup with its title followed by its contentId.
    const lockupTitle = '"lockupMetadataViewModel":{"title":{"content":"';
    for (const chunk of html.split(lockupTitle).slice(1)) {
      const title = chunk.match(/^((?:[^"\\]|\\.)+)"/);
      const id = chunk.match(/"contentId":"([a-zA-Z0-9_-]{11})","contentType":"LOCKUP_CONTENT_TYPE_VIDEO"/);
      if (title && id) {
        push(id[1], title[1]);
      }
    }

    // Legacy layout.
    if (items.length === 0) {
      const legacy = /"videoRenderer":\{"videoId":"([a-zA-Z0-9_-]{11})"[\s\S]*?"title":\{"runs":\[\{"text":"([^"]+)"/g;
      for (const match of html.matchAll(legacy)) {
        push(match[1], match[2]);
      }
    }

    if (items.length === 0) {
      return FALLBACK_STREAMS;
    }

    return Promise.all(
      items.map(async (item) => ({ ...item, thumbnail: await bestThumbnail(item.id) })),
    );
  } catch {
    return FALLBACK_STREAMS;
  }
}

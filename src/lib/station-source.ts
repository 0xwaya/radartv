import { stationLiveHlsUrl, stationPlayerInfoUrl } from '@/content/site';

type PlayerInfo = {
  type?: string;
  sources?: { src?: string }[];
};

/**
 * Reads the same JSON the tvstream.cl player loads, so the portal follows whatever
 * source Deibis has configured in his tvstream panel. Falls back to the configured URL.
 */
export async function resolveStationSource(): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);

  try {
    const response = await fetch(stationPlayerInfoUrl, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!response.ok) {
      return stationLiveHlsUrl;
    }
    const info = (await response.json()) as PlayerInfo;
    const src = info.sources?.find((item) => typeof item.src === 'string' && item.src)?.src;
    return src ?? stationLiveHlsUrl;
  } catch {
    return stationLiveHlsUrl;
  } finally {
    clearTimeout(timer);
  }
}

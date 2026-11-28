/** User-gesture events so video players only start after an explicit click. */

export const LIVE_TV_PLAY_EVENT = 'radartv:play-station-tv';
export const LIVE_TV_TOGGLE_EVENT = 'radartv:toggle-station-tv';

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
  });
}

/** Starts the station live TV HLS player (not the radio). */
export function requestLiveTvPlay() {
  if (typeof window === 'undefined') {
    return;
  }

  scrollToId('tv-en-vivo');
  window.dispatchEvent(new CustomEvent(LIVE_TV_PLAY_EVENT));
}

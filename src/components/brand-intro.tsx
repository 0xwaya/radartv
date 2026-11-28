'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const SEEN_KEY = 'dr-intro-seen';
const MAX_VISIBLE_MS = 8000;

export function BrandIntro() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* storage can be unavailable in private mode */
    }
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 650);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {
      seen = false;
    }
    if (reduced || seen) {
      setVisible(false);
      return;
    }

    const video = videoRef.current;
    video?.play().catch(dismiss);
    const timer = window.setTimeout(dismiss, MAX_VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [dismiss]);

  useEffect(() => {
    if (!visible) {
      return;
    }
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      aria-label="Deibis Romero"
      className={`brand-intro ${leaving ? 'brand-intro--leaving' : ''}`}
      role="dialog"
    >
      <video
        ref={videoRef}
        className="brand-intro__video"
        muted
        onEnded={dismiss}
        onError={dismiss}
        playsInline
        poster="/video/dr-intro-poster.jpg"
        preload="auto"
      >
        <source src="/video/dr-intro.mp4" type="video/mp4" />
      </video>
      <button className="brand-intro__skip" onClick={dismiss} type="button">
        Saltar
      </button>
    </div>
  );
}

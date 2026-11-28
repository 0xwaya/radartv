'use client';

import Hls from 'hls.js';
import { AlertCircle, ExternalLink, Maximize, Minimize, Pause, Play, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { usePlayer } from '@/components/player/player-provider';
import { stationEmbedUrl, stationLivePoster } from '@/content/site';
import { LIVE_TV_TOGGLE_EVENT, requestLiveTvPlay } from '@/lib/live-media-events';
import { resolveStationSource } from '@/lib/station-source';

type LiveTvPlayerProps = {
  className?: string;
};

type PlayerStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

/**
 * Station live TV — the tvstream.cl feed Deibis runs on elradartv.cl, played through hls.js.
 * The source comes from the tvstream player's own JSON, so it follows his panel settings.
 * Click-to-play; stopTv() tears down HLS so the radio can take over cleanly.
 */
export function LiveTvPlayer({ className = '' }: LiveTvPlayerProps) {
  const { isTvActive, startTv, stopTv, reportTvStatus } = usePlayer();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsHidden, setControlsHidden] = useState(false);
  const hlsRef = useRef<Hls | null>(null);
  const attachTokenRef = useRef(0);
  const sourceRef = useRef<string | null>(null);
  const networkRetriesRef = useRef(0);
  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const destroyHls = useCallback(() => {
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
  }, []);

  const hardStopVideo = useCallback(() => {
    const video = videoRef.current;
    destroyHls();
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    setStatus('idle');
    setErrorMessage(null);
  }, [destroyHls]);

  const handlePlayRejected = useCallback((error: unknown) => {
    if (error instanceof DOMException && error.name === 'NotAllowedError') {
      setStatus('paused');
      setErrorMessage(null);
      return;
    }
    setStatus('error');
    setErrorMessage('No se pudo iniciar la señal de la estación.');
  }, []);

  useEffect(() => {
    void resolveStationSource().then((url) => {
      sourceRef.current = url;
    });
  }, []);

  const attachStream = useCallback(async () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    void reloadToken;

    destroyHls();
    setStatus('loading');
    setErrorMessage(null);

    const token = ++attachTokenRef.current;
    const sourceUrl = sourceRef.current ?? (await resolveStationSource());
    sourceRef.current = sourceUrl;
    if (token !== attachTokenRef.current || !videoRef.current) {
      return;
    }

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 30,
      });
      hlsRef.current = hls;
      hls.loadSource(sourceUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        networkRetriesRef.current = 0;
        void video.play().catch(handlePlayRejected);
      });
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal) {
          return;
        }

        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && networkRetriesRef.current < 3) {
          networkRetriesRef.current += 1;
          hls.startLoad();
          return;
        }

        if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          hls.recoverMediaError();
          return;
        }

        setStatus('error');
        setErrorMessage(
          'No se pudo cargar la señal de la estación. Prueba de nuevo o ábrela en el enlace externo.',
        );
        destroyHls();
      });
      return;
    }

    // Native HLS is the fallback (iPhone Safari): newer Chrome also reports native support, but
    // restarting a stopped stream through it fails on this server, so hls.js goes first.
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = sourceUrl;
      void video.play().catch(handlePlayRejected);
      return;
    }

    setStatus('error');
    setErrorMessage('Este navegador no soporta reproducción HLS integrada.');
  }, [destroyHls, handlePlayRejected, reloadToken]);

  useEffect(() => {
    if (!isTvActive) {
      hardStopVideo();
      return;
    }

    void attachStream();
    return () => {
      attachTokenRef.current += 1;
      destroyHls();
    };
  }, [attachStream, destroyHls, hardStopVideo, isTvActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const onPlaying = () => setStatus('playing');
    const onPause = () => {
      if (!video.ended) {
        setStatus((current) => (current === 'error' || current === 'idle' ? current : 'paused'));
      }
    };
    const onWaiting = () => setStatus('loading');
    const onError = () => {
      if (!isTvActive) {
        return;
      }
      setStatus('error');
      setErrorMessage('La señal de la estación no está disponible en este momento.');
    };

    video.addEventListener('playing', onPlaying);
    video.addEventListener('pause', onPause);
    video.addEventListener('waiting', onWaiting);
    video.addEventListener('error', onError);

    return () => {
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('waiting', onWaiting);
      video.removeEventListener('error', onError);
    };
  }, [isTvActive]);

  const togglePlayback = async () => {
    if (!isTvActive) {
      startTv();
      return;
    }

    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (status === 'error') {
      setReloadToken((value) => value + 1);
      return;
    }

    try {
      if (video.paused) {
        await video.play();
      } else {
        video.pause();
      }
    } catch {
      setStatus('error');
      setErrorMessage('No se pudo iniciar el video. Revisa tu conexión o permite la reproducción.');
    }
  };

  const retry = () => {
    if (!isTvActive) {
      startTv();
      return;
    }
    setReloadToken((value) => value + 1);
  };

  const isPlaying = status === 'playing';

  const revealControls = useCallback(() => {
    setControlsHidden(false);
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (document.fullscreenElement === frameRef.current && status === 'playing') {
      hideTimerRef.current = setTimeout(() => setControlsHidden(true), 3000);
    }
  }, [status]);

  useEffect(() => {
    const onChange = () => {
      const active = document.fullscreenElement === frameRef.current;
      setIsFullscreen(active);
      if (!active) {
        setControlsHidden(false);
      }
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    revealControls();
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, [isFullscreen, revealControls]);

  const toggleFullscreen = async () => {
    const frame = frameRef.current;
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!frame || !video) {
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => undefined);
      return;
    }

    if (frame.requestFullscreen) {
      await frame.requestFullscreen().catch(() => undefined);
      return;
    }

    // iPhone Safari only allows fullscreen on the video element itself.
    video.webkitEnterFullscreen?.();
  };

  const toggleRef = useRef(togglePlayback);
  useEffect(() => {
    toggleRef.current = togglePlayback;
  });

  useEffect(() => {
    reportTvStatus(isTvActive ? status : 'idle');
  }, [isTvActive, reportTvStatus, status]);

  useEffect(() => stopTv, [stopTv]);

  useEffect(() => {
    const onToggle = () => void toggleRef.current();
    window.addEventListener(LIVE_TV_TOGGLE_EVENT, onToggle);
    return () => window.removeEventListener(LIVE_TV_TOGGLE_EVENT, onToggle);
  }, []);

  return (
    <div className={`live-tv ${className}`.trim()} id="tv-en-vivo">
      <div
        className={`live-tv__frame${isPlaying ? ' live-tv__frame--playing' : ''}${controlsHidden ? ' live-tv__frame--idle' : ''}`}
        onDoubleClick={(event) => {
          if (isTvActive && !(event.target as HTMLElement).closest('button, a')) {
            void toggleFullscreen();
          }
        }}
        onPointerMove={revealControls}
        onPointerDown={revealControls}
        ref={frameRef}
      >
        <video
          ref={videoRef}
          className="live-tv__video"
          controls={false}
          playsInline
          poster={stationLivePoster}
          preload="none"
        />
        <div className="live-tv__overlay">
          <div className="live-tv__badge">
            <span className="live-pulse" aria-hidden="true" />
            <span>Estación en vivo</span>
          </div>
          <div className="live-tv__controls">
            <button
              aria-label={isPlaying ? 'Pausar TV de la estación' : 'Reproducir TV de la estación'}
              className="live-tv__play"
              onClick={() => void togglePlayback()}
              type="button"
            >
              {status === 'error' ? (
                <RefreshCw size={18} />
              ) : isPlaying ? (
                <Pause size={18} />
              ) : (
                <Play size={18} />
              )}
              {status === 'error' ? 'Reintentar' : isPlaying ? 'Pausar' : 'Ver en vivo'}
            </button>
            {isTvActive ? (
              <button className="live-tv__external" onClick={stopTv} type="button">
                Detener
              </button>
            ) : (
              <a
                className="live-tv__external"
                href={stationEmbedUrl}
                rel="noreferrer"
                target="_blank"
              >
                <ExternalLink size={15} />
                Abrir fuente
              </a>
            )}
            {isTvActive ? (
              <button
                aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
                className="live-tv__fullscreen"
                onClick={() => void toggleFullscreen()}
                title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
                type="button"
              >
                {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
            ) : null}
          </div>
        </div>
        {status === 'loading' ? <div className="live-tv__loading">Conectando señal…</div> : null}
      </div>
      {errorMessage ? (
        <div className="live-tv__meta">
          <p className="live-tv__error" role="alert">
            <AlertCircle size={15} />
            <span>{errorMessage}</span>
            <button className="text-link" onClick={retry} type="button">
              Reintentar
            </button>
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function WatchLiveButton({
  label = 'Ver TV En Vivo',
  variant = 'secondary',
}: {
  label?: string;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <button
      className={`button button--${variant}`}
      onClick={() => requestLiveTvPlay()}
      type="button"
    >
      <Play size={16} />
      {label}
    </button>
  );
}

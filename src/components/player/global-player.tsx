"use client";

import { Pause, Play, Radio, Volume2 } from "lucide-react";

import { useLang } from "@/components/lang-provider";
import { usePlayer } from "@/components/player/player-provider";

export function GlobalPlayer() {
  const {
    activeMedium,
    currentTrack,
    errorMessage,
    isLoading,
    isPlaying,
    setVolume,
    stopAll,
    togglePlayback,
    tvStatus,
    volume,
  } = usePlayer();

  const { lang } = useLang();
  const es = lang === "es";

  const onTv = activeMedium === "tv";
  const tvConnecting = onTv && (tvStatus === "loading" || tvStatus === "idle");
  const connecting = onTv ? tvConnecting : isLoading;
  const playing = onTv ? tvStatus === "playing" : isPlaying;
  const busy = onTv || isPlaying || isLoading;

  const title = onTv
    ? es
      ? "TV en vivo"
      : "Live TV"
    : isLoading
      ? es
        ? "Conectando radio en vivo…"
        : "Connecting live radio…"
      : (currentTrack?.title ??
        (es ? "Listo para reproducir en vivo" : "Ready to play live"));

  const subtitle =
    errorMessage ??
    (onTv
      ? es
        ? "La radio está detenida. Escuchar En Vivo vuelve a la radio."
        : "Radio is stopped. Listen Live returns to the radio."
      : (currentTrack?.subtitle ??
        (es ? "Radio y TV en vivo, una a la vez." : "Live radio and TV, one at a time.")));

  const buttonLabel = connecting
    ? es
      ? "Conectando…"
      : "Connecting…"
    : playing
      ? es
        ? "Pausar"
        : "Pause"
      : onTv && tvStatus === "error"
        ? es
          ? "Reintentar"
          : "Retry"
        : es
          ? "Reproducir"
          : "Play";

  return (
    <div className={`global-player${busy ? " global-player--active" : ""}`}>
      <div className="shell global-player__inner">
        <div className="global-player__meta">
          <span className="global-player__badge">
            <Radio size={14} />
            {es ? "Reproductor permanente" : "Always-on player"}
          </span>
          <div>
            <p className="global-player__title">{title}</p>
            <p
              className={`global-player__subtitle${errorMessage ? " global-player__subtitle--error" : ""}`}
            >
              {subtitle}
            </p>
          </div>
        </div>
        <div className="global-player__controls">
          <button
            className="player-button"
            disabled={connecting}
            onClick={() => void togglePlayback()}
            type="button"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {buttonLabel}
          </button>
          <button
            className="player-button player-button--quiet"
            onClick={stopAll}
            type="button"
          >
            {es ? "Detener" : "Stop"}
          </button>
          <label className="global-player__volume">
            <Volume2 size={16} />
            <input
              aria-label={es ? "Volumen del reproductor" : "Player volume"}
              max="1"
              min="0"
              onChange={(event) => setVolume(Number(event.target.value))}
              step="0.01"
              type="range"
              value={volume}
            />
          </label>
        </div>
      </div>
    </div>
  );
}

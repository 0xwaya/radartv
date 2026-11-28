"use client";

import { Pause, Play, Radio, Volume2 } from "lucide-react";

import { useLang } from "@/components/lang-provider";
import { usePlayer } from "@/components/player/player-provider";

export function GlobalPlayer() {
  const {
    currentTrack,
    isPlaying,
    isLoading,
    isTvActive,
    isMinutoActive,
    togglePlayback,
    stop,
    stopTv,
    stopMinuto,
    setVolume,
    volume,
    errorMessage,
  } = usePlayer();

  const { lang } = useLang();
  const es = lang === "es";

  const busy = isPlaying || isLoading || isTvActive || isMinutoActive;

  const title = isMinutoActive
    ? es
      ? "Minuto en la Noticia activo"
      : "Minuto en la Noticia is playing"
    : isTvActive
      ? es
        ? "Señal de la estación activa"
        : "Station signal is playing"
      : isLoading
        ? es
          ? "Conectando radio en vivo…"
          : "Connecting live radio…"
        : (currentTrack?.title ??
          (es ? "Listo para reproducir en vivo" : "Ready to play live"));

  const subtitle =
    errorMessage ??
    (isMinutoActive
      ? es
        ? "Radio y TV de estación detenidas. Usa Escuchar En Vivo o Ver TV En Vivo para cambiar."
        : "Radio and station TV are stopped. Use Listen Live or Watch TV Live to switch."
      : isTvActive
        ? es
          ? "Radio y Minuto detenidos. Usa Escuchar En Vivo para volver a la radio."
          : "Radio and Minuto are stopped. Use Listen Live to return to the radio."
        : (currentTrack?.subtitle ??
          (es
            ? "Radio, señal de estación y Minuto son señales distintas — una a la vez."
            : "Radio, station signal and Minuto are separate signals — one at a time.")));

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
            disabled={isLoading}
            onClick={() => void togglePlayback()}
            type="button"
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            {isLoading
              ? es
                ? "Conectando…"
                : "Connecting…"
              : isPlaying
                ? es
                  ? "Pausar"
                  : "Pause"
                : es
                  ? "Reproducir"
                  : "Play"}
          </button>
          <button
            className="player-button player-button--quiet"
            onClick={() => {
              stop();
              stopTv();
              stopMinuto();
            }}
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

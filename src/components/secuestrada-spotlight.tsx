'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type MouseEvent } from 'react';

type Shot = {
  alt: string;
  height: number;
  src: string;
  width: number;
};

const poster: Shot = {
  alt: 'Póster de Secuestrada: La Película',
  height: 1024,
  src: '/images/secuestrada-poster.jpg',
  width: 918,
};

const cast: Shot = {
  alt: 'Reparto de Secuestrada: La Película. Deibis Romero interpreta al periodista.',
  height: 1297,
  src: '/images/secuestrada-reparto.jpg',
  width: 1000,
};

function lockScroll() {
  document.documentElement.classList.add('lightbox-open');
}

function unlockScroll() {
  document.documentElement.classList.remove('lightbox-open');
}

function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function SecuestradaSpotlight() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [shot, setShot] = useState<Shot | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !shot || dialog.open) return;
    dialog.showModal();
    lockScroll();
    return () => unlockScroll();
  }, [shot]);

  function open(next: Shot, event: MouseEvent<HTMLAnchorElement>) {
    if (!isPlainClick(event)) return;
    if (typeof dialogRef.current?.showModal !== 'function') return;
    event.preventDefault();
    setShot(next);
  }

  function close() {
    dialogRef.current?.close();
  }

  function onClose() {
    unlockScroll();
    setShot(null);
  }

  return (
    <div className="card card--feature film-feature">
      <a
        aria-label="Ampliar el póster de Secuestrada"
        className="film-feature__poster-link"
        href={poster.src}
        onClick={(event) => open(poster, event)}
      >
        <Image
          alt=""
          className="film-feature__poster"
          height={poster.height}
          sizes="(max-width: 640px) 70vw, 280px"
          src={poster.src}
          width={poster.width}
        />
      </a>
      <div>
        <p className="kicker">Secuestrada · La Película</p>
        <h3>Basada en hechos reales</h3>
        <p>
          Deibis Romero participa como el periodista en esta película venezolana de Producciones GAIA, escrita por
          Kilbert Mayor.
        </p>
        <div className="hero__actions">
          <a
            className="button button--primary"
            href="https://www.instagram.com/secuestrada.film/"
            rel="noreferrer"
            target="_blank"
          >
            Seguir la película
          </a>
          <a className="text-link" href={cast.src} onClick={(event) => open(cast, event)}>
            Ver el reparto
          </a>
        </div>
      </div>
      <dialog
        aria-label={shot?.alt ?? 'Imagen de Secuestrada'}
        className="lightbox"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onClose={onClose}
        ref={dialogRef}
      >
        <button aria-label="Cerrar" className="lightbox__close" onClick={close} type="button">
          <span aria-hidden="true">×</span>
        </button>
        {shot ? (
          <Image
            alt={shot.alt}
            className="lightbox__image"
            height={shot.height}
            sizes="92vw"
            src={shot.src}
            style={{ width: 'auto', height: 'auto' }}
            width={shot.width}
          />
        ) : null}
      </dialog>
    </div>
  );
}

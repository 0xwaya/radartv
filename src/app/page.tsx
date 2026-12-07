import Image from 'next/image';
import Link from 'next/link';

import { LiveTvPlayer, WatchLiveButton } from '@/components/player/live-tv-player';
import { PlayerLaunchButton } from '@/components/player/player-launch-button';
import { SectionHeading } from '@/components/section-heading';
import { SloganRibbon } from '@/components/slogan-quote';
import {
  brandSummary,
  deibisProfile,
  liveTrack,
  socialLinks,
  whatsappLink,
  youtubeStreamsUrl,
} from '@/content/site';
import { externalAnchorProps } from '@/lib/external-href';
import { buildOrganizationSchema, buildPersonSchema } from '@/lib/seo/schema';
import { getTopStreams } from '@/lib/youtube-streams';

type HomePageProps = {
  searchParams?: Promise<{
    lang?: string;
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const lang = resolvedSearchParams.lang === 'en' ? 'en' : 'es';
  const es = lang === 'es';

  const t = {
    liveBadge: es ? 'En vivo' : 'Live',
    heroEyebrow: es ? 'Portal oficial · Chile' : 'Official portal · Chile',
    heroTitle: es ? 'TV y Radio en vivo, sin rodeos.' : 'Live TV and Radio, no friction.',
    heroBody: es
      ? brandSummary.body
      : 'This portal prioritizes live TV and Radio for Chilean audiences with direct access to contact and social channels.',
    tvEyebrow: 'El Radar TV',
    tvTitle: es ? 'La señal en vivo' : 'The live signal',
    tvDesc: es
      ? 'La misma transmisión que se ve en elradartv.cl.'
      : 'The same broadcast you see on elradartv.cl.',
    newsEyebrow: es ? 'Noticias · YouTube' : 'News · YouTube',
    newsTitle: 'Minuto en la Noticia',
    newsDesc: es
      ? 'Lo último de Noticias al Día, publicado en el canal de YouTube de Deibis.'
      : 'The latest Noticias al Día, published on Deibis’ YouTube channel.',
    watch: es ? 'Ver en YouTube' : 'Watch on YouTube',
    allNews: es ? 'Ver todos en YouTube' : 'See all on YouTube',
    contactEyebrow: 'Deibis Romero',
    contactTitle: es ? '¿Quieres hablar con Deibis?' : 'Want to talk to Deibis?',
    contactDesc: es
      ? 'Colaboraciones, entrevistas, eventos y contrataciones.'
      : 'Collaborations, interviews, events, and bookings.',
    openWhatsapp: es ? 'Escribir por WhatsApp' : 'Message on WhatsApp',
    filmLabel: es ? 'Participación especial' : 'Special appearance',
    filmKicker: es ? 'Participación especial' : 'Special appearance',
    filmTitle: es
      ? 'Deibis Romero es el periodista en Secuestrada: La Película'
      : 'Deibis Romero plays the journalist in Secuestrada: La Película',
    filmCta: es ? 'Conocer más' : 'Learn more',
    socialTitle: es ? 'Sigue la señal' : 'Follow the signal',
  };

  const schemas = [buildPersonSchema(), buildOrganizationSchema()];
  const news = await getTopStreams(3, { titleFilter: /noticias\s+al\s+d[ií]a/i });

  return (
    <>
      <section className="hero-stage">
        <div className="hero-stage__atmosphere" aria-hidden="true">
          <div className="hero-stage__portrait">
            <Image
              alt=""
              className="hero-stage__portrait-img"
              fill
              priority
              sizes="(max-width: 980px) 100vw, 58vw"
              src={deibisProfile.image}
            />
          </div>
        </div>

        <div className="shell hero-stage__content reveal">
          <div className="hero-stage__live">
            <span className="live-pulse" aria-hidden="true" />
            <span>{t.liveBadge}</span>
          </div>
          <p className="hero-stage__brand">
            Deibis <span className="wordmark__last">Romero</span>
          </p>
          <p className="hero-stage__role">Locutor y Presentador · El Radar TV</p>
          <p className="hero-stage__eyebrow">{t.heroEyebrow}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-stage__lede">{t.heroBody}</p>
          <div className="hero__actions">
            <PlayerLaunchButton track={liveTrack} />
            <WatchLiveButton />
          </div>
        </div>
      </section>

      <SloganRibbon />

      <aside aria-label={t.filmLabel} className="shell film-strip reveal">
        <Link className="film-strip__link" href="/deibisromero#secuestrada">
          <Image
            alt=""
            className="film-strip__poster"
            height={512}
            sizes="56px"
            src="/images/secuestrada-icon.jpg"
            width={512}
          />
          <span className="film-strip__text">
            <span className="kicker">{t.filmKicker}</span>
            <span className="film-strip__title">{t.filmTitle}</span>
          </span>
          <span className="film-strip__cta">{t.filmCta}</span>
        </Link>
      </aside>

      <section className="shell content-block" id="en-vivo">
        <SectionHeading eyebrow={t.tvEyebrow} title={t.tvTitle} description={t.tvDesc} />
        <LiveTvPlayer />
      </section>

      <section className="shell content-block" id="noticias">
        <SectionHeading eyebrow={t.newsEyebrow} title={t.newsTitle} description={t.newsDesc} />
        <div className="streams-grid">
          {news.map((item) => (
            <article key={item.id} className="stream-tile">
              <a
                aria-hidden="true"
                className={`stream-tile__media${item.thumbnail ? '' : ' stream-tile__media--brand'}`}
                href={item.url}
                rel="noreferrer"
                tabIndex={-1}
                target="_blank"
              >
                {item.thumbnail ? (
                  <>
                    <Image
                      alt=""
                      className="stream-tile__image"
                      height={720}
                      sizes="(max-width: 900px) 100vw, 33vw"
                      src={item.thumbnail}
                      width={1280}
                    />
                    <span className="stream-tile__shade" />
                  </>
                ) : (
                  <Image
                    alt=""
                    className="stream-tile__brand-mark"
                    height={512}
                    src="/images/radar-logo.png"
                    width={512}
                  />
                )}
              </a>
              <div className="stream-tile__meta">
                <h3>
                  <a href={item.url} rel="noreferrer" target="_blank">
                    {item.title}
                  </a>
                </h3>
              </div>
            </article>
          ))}
        </div>
        <div className="hero__actions">
          <a className="button button--secondary" href={youtubeStreamsUrl} rel="noreferrer" target="_blank">
            {t.allNews}
          </a>
        </div>
      </section>

      <section className="shell content-block content-block--finale" id="contacto">
        <div className="finale-panel">
          <div>
            <p className="kicker">{t.contactEyebrow}</p>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactDesc}</p>
            <a className="button button--primary" href={whatsappLink} rel="noreferrer" target="_blank">
              {t.openWhatsapp}
            </a>
          </div>
          <div>
            <p className="kicker">{t.socialTitle}</p>
            <div className="social-strip social-strip--bare">
              {socialLinks.map((item) => (
                <a key={item.href} {...externalAnchorProps(item.href)}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
        type="application/ld+json"
      />
    </>
  );
}

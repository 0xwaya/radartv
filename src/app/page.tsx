import Image from 'next/image';
import Link from 'next/link';

import { InstagramCurated } from '@/components/instagram-curated';
import { SloganQuote, SloganRibbon } from '@/components/slogan-quote';
import { LiveTvPlayer, WatchLiveButton } from '@/components/player/live-tv-player';
import { MinutoNewsPlayer, WatchMinutoButton } from '@/components/player/minuto-news-player';
import { PlayerLaunchButton } from '@/components/player/player-launch-button';
import { SectionHeading } from '@/components/section-heading';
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
  const langSuffix = lang === 'en' ? '?lang=en' : '';

  const t = {
    brand: 'Deibis Romero',
    liveBadge: lang === 'es' ? 'En vivo' : 'Live',
    heroEyebrow: lang === 'es' ? 'Portal oficial · Chile' : 'Official portal · Chile',
    heroTitle: lang === 'es' ? 'TV y Radio en vivo, sin rodeos.' : 'Live TV and Radio, no friction.',
    heroBody:
      lang === 'es'
        ? brandSummary.body
        : 'This portal prioritizes live TV and Radio for Chilean audiences with direct access to contact and social channels.',
    profileBtn: lang === 'es' ? 'Perfil de Deibis' : 'Deibis Profile',
    mediaBtn: 'El Radar TV',
    radioLabel: lang === 'es' ? 'Radio 24/7' : 'Radio 24/7',
    radioCardDesc:
      lang === 'es'
        ? 'Señal principal con el reproductor integrado.'
        : 'Main feed with the integrated player.',
    newsPill: lang === 'es' ? 'Programa' : 'Show',
    contactPill: lang === 'es' ? 'Contacto' : 'Contact',
    newsTitle: lang === 'es' ? 'Minuto en la Noticia' : 'Minuto en la Noticia',
    newsCardDesc:
      lang === 'es'
        ? 'Boletín informativo (embed tvstream). Distinto de la radio y de la señal de la estación.'
        : 'News bulletin (tvstream embed). Separate from radio and the station live feed.',
    newsCta: lang === 'es' ? 'Ver Minuto' : 'Watch Minuto',
    contactCardTitle: lang === 'es' ? 'Habla con Deibis' : 'Talk to Deibis',
    contactCardDesc:
      lang === 'es'
        ? 'Colaboraciones, entrevistas o contrataciones.'
        : 'Collaborations, interviews, or bookings.',
    openWhatsapp: lang === 'es' ? 'Abrir WhatsApp' : 'Open WhatsApp',
    contactSectionTitle:
      lang === 'es' ? '¿Quieres hablar con Deibis ahora?' : 'Want to talk to Deibis right now?',
    contactSectionDesc:
      lang === 'es'
        ? 'WhatsApp directo para colaboraciones, eventos y contrataciones.'
        : 'Direct WhatsApp for collaborations, events, and bookings.',
    streamsEyebrow: lang === 'es' ? 'Emisiones' : 'Broadcasts',
    streamsTitle:
      lang === 'es' ? 'Últimas transmisiones destacadas' : 'Latest featured streams',
    streamsDesc:
      lang === 'es'
        ? 'Directos y emisiones del canal oficial de Deibis en YouTube.'
        : 'Latest broadcasts from Deibis’ official YouTube channel.',
    openStream: lang === 'es' ? 'Abrir stream' : 'Open Stream',
    openStreamsGallery:
      lang === 'es' ? 'Ver todos los streams' : 'View full stream gallery',
    socialEyebrow: lang === 'es' ? 'Redes' : 'Social',
    socialTitle:
      lang === 'es' ? 'Sigue la señal' : 'Follow the signal',
    socialDesc:
      lang === 'es'
        ? 'Canales oficiales para contenido, clips y anuncios.'
        : 'Official channels for content, clips, and updates.',
    explore: lang === 'es' ? 'Explorar' : 'Explore',
  };

  const schemas = [buildPersonSchema(), buildOrganizationSchema()];
  const topStreams = await getTopStreams(6);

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
          <div className="hero-stage__links">
            <Link href={`/deibisromero${langSuffix}`}>{t.profileBtn}</Link>
            <Link href={`/elradartv${langSuffix}`}>{t.mediaBtn}</Link>
          </div>
        </div>
      </section>

      <SloganRibbon />

      <section className="shell action-rail action-rail--compact reveal" aria-label={t.explore}>
        <article className="action-rail__item action-rail__item--accent">
          <span className="pill">{t.newsPill}</span>
          <h2>{t.newsTitle}</h2>
          <p>{t.newsCardDesc}</p>
          <WatchMinutoButton label={t.newsCta} />
        </article>
        <article className="action-rail__item">
          <span className="pill">{t.contactPill}</span>
          <h2>{t.contactCardTitle}</h2>
          <p>{t.contactCardDesc}</p>
          <a className="button button--secondary" href={whatsappLink} rel="noreferrer" target="_blank">
            {t.openWhatsapp}
          </a>
        </article>
      </section>

      <section className="shell content-block">
        <SectionHeading
          eyebrow={lang === 'es' ? 'TV · Estación' : 'TV · Station'}
          title={
            lang === 'es' ? 'Señal de video de la estación' : 'Station live video feed'
          }
          description={
            lang === 'es'
              ? 'La señal oficial de El Radar TV (tvstream.cl), la misma que se ve en elradartv.cl. No es la radio.'
              : 'The official El Radar TV signal (tvstream.cl), the same one shown on elradartv.cl. Not the radio.'
          }
        />
        <LiveTvPlayer />
      </section>

      <section className="shell content-block">
        <SectionHeading
          eyebrow={lang === 'es' ? 'Noticias · Minuto' : 'News · Minuto'}
          title={t.newsTitle}
          description={
            lang === 'es'
              ? 'Embed que envió Deibis (tvstream.cl). Boletín informativo, separado de la señal de la estación.'
              : 'Embed Deibis sent (tvstream.cl). News bulletin, separate from the station live feed.'
          }
        />
        <MinutoNewsPlayer />
      </section>

      <section className="shell content-block" id="emisiones">
        <SectionHeading
          eyebrow={t.streamsEyebrow}
          title={t.streamsTitle}
          description={t.streamsDesc}
        />
        <div className="streams-grid">
          {topStreams.map((stream) => (
            <article key={stream.id} className="stream-tile">
              <a
                aria-label={`${t.openStream}: ${stream.title}`}
                className={`stream-tile__media${stream.thumbnail ? '' : ' stream-tile__media--brand'}`}
                href={stream.url}
                rel="noreferrer"
                target="_blank"
              >
                {stream.thumbnail ? (
                  <>
                    <Image
                      alt={stream.title}
                      className="stream-tile__image"
                      height={720}
                      sizes="(max-width: 900px) 100vw, 33vw"
                      src={stream.thumbnail}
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
                <p className="kicker">YouTube</p>
                <h3>{stream.title}</h3>
                <a className="text-link" href={stream.url} rel="noreferrer" target="_blank">
                  {t.openStream}
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="hero__actions">
          <a className="button button--secondary" href={youtubeStreamsUrl} rel="noreferrer" target="_blank">
            {t.openStreamsGallery}
          </a>
        </div>
      </section>

      <InstagramCurated
        description={
          lang === 'es'
            ? 'Selección editorial de temas del universo @deibisromero: actualidad, entrevistas, territorio y bastidores. Instagram exige login para embeds en vivo; aquí va curado y listo para abrir el feed.'
            : 'Editorial selection from the @deibisromero universe: news, interviews, local stories, and behind the scenes. Open Instagram for the live feed.'
        }
        title={lang === 'es' ? 'Curado desde @deibisromero' : 'Curated from @deibisromero'}
      />

      <SloganQuote lang={lang} />

      <section className="shell content-block content-block--finale">
        <div className="finale-panel">
          <div>
            <p className="kicker">{t.socialEyebrow}</p>
            <h2>{t.contactSectionTitle}</h2>
            <p>{t.contactSectionDesc}</p>
            <a className="button button--primary" href={whatsappLink} rel="noreferrer" target="_blank">
              {t.openWhatsapp}
            </a>
          </div>
          <div>
            <p className="kicker">{t.socialTitle}</p>
            <p className="finale-panel__hint">{t.socialDesc}</p>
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

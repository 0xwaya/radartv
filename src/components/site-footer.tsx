import {
  Facebook,
  Globe,
  Home,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Smartphone,
  Tv,
  Twitch,
  Twitter,
  User,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { BrandLockup } from '@/components/brand-lockup';
import { appLinks, deibisProfile, officialSites, socialLinks, whatsappLink } from '@/content/site';
import { externalAnchorProps, instagramBridgePath } from '@/lib/external-href';

const socialIcons: Record<string, LucideIcon> = {
  Instagram,
  'Instagram El Radar': Instagram,
  TikTok: Music2,
  Facebook,
  X: Twitter,
  YouTube: Youtube,
  Twitch,
};

const pageLinks: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/elradartv', label: 'En Vivo', icon: Tv },
  { href: '/deibisromero', label: 'Perfil', icon: User },
  { href: '/epk', label: 'EPK', icon: Globe },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell site-footer__shell">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <BrandLockup className="brand-lockup--footer" />
            <p className="site-footer__desc">
              Portal oficial de Deibis Romero en Chile: TV y radio en vivo, perfil profesional y
              contacto directo.
            </p>
            <Link className="site-footer__ig" href={instagramBridgePath}>
              @deibisromero
            </Link>
          </div>

          <div className="site-footer__columns">
            <div className="site-footer__group site-footer__group--pages">
              <p className="site-footer__title">Explorar</p>
              <nav className="site-footer__links site-footer__links--chips" aria-label="Navegación">
                {pageLinks.map(({ href, label, icon: Icon }) => (
                  <Link key={href} href={href}>
                    <Icon aria-hidden="true" size={16} />
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="site-footer__group site-footer__group--social">
              <p className="site-footer__title">Redes</p>
              <nav className="site-footer__links site-footer__links--social" aria-label="Redes sociales">
                {socialLinks.map((item) => {
                  const Icon = socialIcons[item.label] ?? Globe;
                  return (
                    <a
                      key={item.href}
                      aria-label={item.label}
                      title={item.label}
                      {...externalAnchorProps(item.href)}
                    >
                      <Icon aria-hidden="true" size={18} />
                      <span>{item.label}</span>
                      {item.label === 'Instagram El Radar' ? (
                        <span aria-hidden="true" className="site-footer__badge">
                          R
                        </span>
                      ) : null}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="site-footer__group site-footer__group--contact">
              <p className="site-footer__title">Contacto</p>
              <nav className="site-footer__links" aria-label="Contacto">
                <a href={whatsappLink} rel="noopener noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" size={16} />
                  WhatsApp
                </a>
                <a href={`mailto:${deibisProfile.email}`}>
                  <Mail aria-hidden="true" size={16} />
                  {deibisProfile.email}
                </a>
                <span className="site-footer__muted">
                  <MapPin aria-hidden="true" size={16} />
                  {deibisProfile.location}
                </span>
              </nav>
            </div>

            <div className="site-footer__group site-footer__group--sites">
              <p className="site-footer__title">Sitios y apps</p>
              <nav
                className="site-footer__links site-footer__links--chips"
                aria-label="Sitios y aplicaciones"
              >
                {officialSites.map((item) => (
                  <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                    <Globe aria-hidden="true" size={16} />
                    {item.label}
                  </a>
                ))}
                {appLinks.map((item) => (
                  <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                    <Smartphone aria-hidden="true" size={16} />
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="site-footer__bar">
          <p className="site-footer__legal">
            © {year} Deibis Romero · El Radar TV. Todos los derechos reservados.
          </p>
          <a
            className="wayalabs-sig"
            href="https://wayalabs.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Diseñado por WayaLabs"
          >
            <span className="wayalabs-sig__label">Diseñado por</span>
            <span className="wayalabs-sig__brand">
              <Image
                alt=""
                className="wayalabs-sig__mark"
                height={28}
                src="/images/wayalabs-mark-nav.png"
                width={44}
              />
              <span className="wayalabs-sig__name">WayaLabs</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

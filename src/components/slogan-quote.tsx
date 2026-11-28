import { deibisSlogan } from '@/content/site';

type SloganQuoteProps = {
  lang?: 'es' | 'en';
};

export function SloganQuote({ lang = 'es' }: SloganQuoteProps) {
  return (
    <section className="shell content-block">
      <figure className="slogan">
        <span aria-hidden="true" className="slogan__mark">
          “
        </span>
        <figcaption className="slogan__label">{deibisSlogan.label[lang]}</figcaption>
        <blockquote className="slogan__text" lang="es">
          {deibisSlogan.before}
          <em>{deibisSlogan.highlight}</em>
          {deibisSlogan.after}
        </blockquote>
        {lang === 'en' ? <p className="slogan__translation">{deibisSlogan.en}</p> : null}
        <p className="slogan__author">Deibis Romero</p>
      </figure>
    </section>
  );
}

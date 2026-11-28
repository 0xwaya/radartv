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

export function SloganRibbon() {
  return (
    <div className="shell slogan-ribbon-wrap reveal">
      <figure className="slogan-ribbon">
        <span aria-hidden="true" className="slogan-ribbon__mark">
          “
        </span>
        <blockquote className="slogan-ribbon__text" lang="es">
          {deibisSlogan.before}
          <em>{deibisSlogan.highlight}</em>
          {deibisSlogan.after}
        </blockquote>
        <figcaption className="slogan-ribbon__author">Deibis Romero</figcaption>
      </figure>
    </div>
  );
}

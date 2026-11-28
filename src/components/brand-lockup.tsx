import Image from 'next/image';

type BrandLockupProps = {
  className?: string;
  showRole?: boolean;
};

export function BrandLockup({ className, showRole = true }: BrandLockupProps) {
  return (
    <span className={`brand-lockup ${className ?? ''}`.trim()}>
      <Image
        alt=""
        aria-hidden="true"
        className="brand-lockup__mark"
        height={48}
        src="/images/dr-r.png"
        width={48}
      />
      <span className="brand-lockup__text">
        <strong className="brand-lockup__name">
          Deibis <span className="wordmark__last">Romero</span>
        </strong>
        {showRole ? <small className="brand-lockup__role">Locutor y Presentador</small> : null}
      </span>
    </span>
  );
}

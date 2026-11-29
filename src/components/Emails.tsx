import type { BrandId } from "../content/samples";
import { SampleFlag } from "./ui";

function Product({ id }: { id: BrandId }) {
  if (id === "sable") {
    return (
      <svg viewBox="0 0 200 210" aria-hidden="true">
        <path fill="#1A1814" d="M38 58 72 28l28 26 28-26 34 30-12 150H50Z" />
        <path fill="#F3F0E8" d="M86 54 100 96l14-42-8-8h-12z" />
        <path fill="#8C3A2F" d="M92 96h16l6 92H86Z" />
      </svg>
    );
  }
  if (id === "vesper") {
    return (
      <svg viewBox="0 0 200 210" aria-hidden="true">
        <rect x="86" y="18" width="28" height="30" fill="#1C3A32" />
        <path fill="#1C3A32" d="M62 52h76l8 140H54Z" />
        <rect x="62" y="108" width="76" height="34" fill="#F3F0E8" />
        <rect x="78" y="118" width="44" height="6" fill="#1C3A32" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 210" aria-hidden="true">
      <ellipse cx="100" cy="46" rx="62" ry="16" fill="#C47A1A" />
      <path fill="#10141C" d="M38 46h124v112H38z" />
      <ellipse cx="100" cy="158" rx="62" ry="16" fill="#C47A1A" />
      <rect x="56" y="84" width="88" height="36" fill="#F6F3EC" />
      <rect x="68" y="96" width="40" height="6" fill="#10141C" />
    </svg>
  );
}

export function EmailArt({
  id,
  brand,
  subject,
}: {
  id: BrandId;
  brand: string;
  subject: string;
}) {
  return (
    <article className={`mail mail-${id}`} aria-label={`Sample email design for ${brand}`}>
      <header>
        <SampleFlag />
        <strong>{brand}</strong>
      </header>
      <p className="mail-subject">{subject}</p>
      <div className="mail-product">
        <Product id={id} />
      </div>
      <div className="mail-lines" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="mail-bar">Sample layout</p>
    </article>
  );
}

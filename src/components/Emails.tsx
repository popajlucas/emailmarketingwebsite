import type { BrandId } from "../content/samples";
import { SampleFlag } from "./ui";

function SablePiece() {
  return (
    <svg viewBox="0 0 320 360" aria-hidden="true">
      <rect width="320" height="360" fill="#14110F" />
      <path fill="#211C19" d="M28 96 78 36h164l50 60-16 230H44Z" />
      <path fill="#2E2723" d="M78 36h164l-18 250H96Z" />
      <path fill="#F4EDE4" d="M132 48 160 108 188 48l-12-10h-32z" />
      <path fill="#8C3A2F" d="M150 108h20l10 168h-40Z" />
      <path fill="#6E2E26" d="M160 108h10l10 168h-20Z" />
      <path fill="none" stroke="#D4A85A" strokeWidth="1.5" d="M96 150h40M184 150h40M96 250h36M188 250h36" />
      <circle cx="118" cy="176" r="4.5" fill="#D4A85A" />
      <circle cx="118" cy="206" r="4.5" fill="#D4A85A" />
      <circle cx="202" cy="176" r="4.5" fill="#D4A85A" />
      <circle cx="202" cy="206" r="4.5" fill="#D4A85A" />
      <path fill="#0C0A09" d="M44 110 78 70v210H48V128z" />
      <path fill="#0C0A09" d="M276 110 242 70v210h30V128z" />
      <path fill="#8C3A2F" d="M48 250h28l6 40H48z" />
      <path fill="#8C3A2F" d="M272 250h-28l-6 40h34z" />
    </svg>
  );
}

function VesperPiece() {
  return (
    <svg viewBox="0 0 320 340" aria-hidden="true">
      <rect width="320" height="340" fill="#E4EEE8" />
      <path fill="#0E2420" d="M128 18h64l6 34h-76z" />
      <rect x="118" y="14" width="84" height="8" fill="#D4A85A" />
      <rect x="124" y="28" width="72" height="4" fill="#D4A85A" />
      <path fill="#14342C" d="M86 64h148l18 230H68Z" />
      <path fill="#1E4A40" d="M104 64h96l12 230H92Z" />
      <path fill="#F7F3EA" opacity="0.18" d="M112 78h28l8 190-36 8z" />
      <rect x="86" y="150" width="148" height="58" fill="#F7F3EA" />
      <text x="160" y="176" textAnchor="middle" fill="#14342C" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800">
        VESPER
      </text>
      <text x="160" y="194" textAnchor="middle" fill="#8C3A2F" fontFamily="Manrope, sans-serif" fontSize="9" fontWeight="700" letterSpacing="2">
        ROOM
      </text>
      <rect x="118" y="268" width="84" height="3" fill="#D4A85A" />
    </svg>
  );
}

function OrchardPiece() {
  return (
    <svg viewBox="0 0 240 280" aria-hidden="true">
      <rect width="240" height="280" fill="#F6E7C8" />
      <ellipse cx="120" cy="46" rx="78" ry="16" fill="#E7C27A" />
      <ellipse cx="120" cy="40" rx="78" ry="14" fill="#F3D48A" />
      <path fill="#1A1814" d="M42 46h156v156H42z" />
      <path fill="#2A241C" d="M120 46h78v156h-78z" />
      <ellipse cx="120" cy="202" rx="78" ry="16" fill="#C47A1A" />
      <ellipse cx="120" cy="46" rx="78" ry="12" fill="#F6E7C8" />
      <rect x="62" y="88" width="116" height="78" fill="#FBF6EA" />
      <path fill="#1F7A46" d="M92 128c10-18 22-18 22-4 0-16 14-20 22-6-8 16-16 18-22 28-6-8-16-12-22-18z" />
      <text x="120" y="118" textAnchor="middle" fill="#1A1814" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800">
        OT
      </text>
      <circle cx="120" cy="176" r="7" fill="#C47A1A" />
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
  if (id === "sable") {
    return (
      <article className="mail mail-sable" aria-label={`Sample email design for ${brand}`}>
        <header>
          <SampleFlag>Concept</SampleFlag>
          <strong>Sable Form</strong>
        </header>
        <div className="mail-cover">
          <SablePiece />
          <div className="mail-cover-copy">
            <p className="mail-kicker">Apparel · sample campaign</p>
            <h3>{subject}</h3>
          </div>
        </div>
        <p>The coat from the last order is still the one. Same cut. The second introduction is the one you do not pay for.</p>
        <p className="mail-cta">Return to it</p>
      </article>
    );
  }

  if (id === "vesper") {
    return (
      <article className="mail mail-vesper" aria-label={`Sample email design for ${brand}`}>
        <header>
          <SampleFlag>Concept</SampleFlag>
          <strong>Vesper Room</strong>
        </header>
        <p className="mail-kicker">Fragrance · sample campaign</p>
        <VesperPiece />
        <h3>{subject}</h3>
        <p>A second note for the person who looked, and left. The bottle stays specific. The list does the rest.</p>
        <p className="mail-cta">See the bottle</p>
      </article>
    );
  }

  return (
    <article className="mail mail-orchard" aria-label={`Sample email design for ${brand}`}>
      <header>
        <SampleFlag>Concept</SampleFlag>
        <strong>Orchard Tin</strong>
      </header>
      <div className="mail-split">
        <OrchardPiece />
        <div>
          <p className="mail-kicker">Supplements · sample campaign</p>
          <h3>{subject}</h3>
          <ol className="mail-steps">
            <li>Remind</li>
            <li>Refill</li>
            <li>Arrive</li>
          </ol>
          <p>The weekend is a sequence, not a shout. The tin is the reason. The timing is the work.</p>
        </div>
      </div>
      <p className="mail-cta">See the plan</p>
    </article>
  );
}

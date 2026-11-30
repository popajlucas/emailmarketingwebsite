const BODY = "M8 4h18a28 28 0 0 1 0 56H8zm18 14h8a12 12 0 0 1 0 28h-8z";
const TOUCH = "M53.9 34.4A28 28 0 0 1 28.4 59.9L27.7 50.9A19 19 0 0 0 44.9 33.7Z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path className="logo-body" fill="currentColor" fillRule="evenodd" d={BODY} />
      <path className="logo-touch" d={TOUCH} />
    </svg>
  );
}

export function Logo({ tone = "on-dark" }: { tone?: "on-dark" | "on-light" | "mono" }) {
  return (
    <span className={`logo logo-${tone}`}>
      <LogoMark className="logo-mark" />
      <span className="logo-words">
        <span className="logo-name">Dobrevo</span>
        <span className="logo-emails">Emails</span>
      </span>
    </span>
  );
}

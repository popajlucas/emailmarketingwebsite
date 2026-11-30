const MARK = "M8 4H26A28 28 0 0 1 26 60H8ZM42 24a8 8 0 1 0 .2 0ZM34 29h18v6H34z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={MARK} />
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

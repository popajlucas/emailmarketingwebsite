export function Logo({ tone = "on-dark" }: { tone?: "on-dark" | "on-light" | "mono" }) {
  return (
    <span className={`logo logo-${tone}`}>
      <span className="logo-name">Dobrevo</span>
      <span className="logo-emails">Emails</span>
    </span>
  );
}

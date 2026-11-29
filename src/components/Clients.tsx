import type { BrandId } from "../content/samples";

const labels: Record<BrandId, string> = {
  sable: "Sable Form, a fictional sample brand",
  vesper: "Vesper Room, a fictional sample brand",
  orchard: "Orchard Tin, a fictional sample brand",
};

export function ClientLockup({ id, className }: { id: BrandId; className?: string }) {
  const name = id === "sable" ? "Sable Form" : id === "vesper" ? "Vesper Room" : "Orchard Tin";
  return (
    <span className={className ? `lockup lockup-${id} ${className}` : `lockup lockup-${id}`}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
        {id === "sable" ? <rect x="4" y="4" width="28" height="28" fill="currentColor" /> : null}
        {id === "vesper" ? <circle cx="18" cy="18" r="12" fill="none" stroke="currentColor" strokeWidth="3" /> : null}
        {id === "orchard" ? (
          <>
            <rect x="6" y="10" width="24" height="16" fill="currentColor" />
            <ellipse cx="18" cy="10" rx="12" ry="4" fill="currentColor" />
          </>
        ) : null}
      </svg>
      <span aria-label={labels[id]}>{name}</span>
    </span>
  );
}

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
        {id === "sable" ? (
          <path d="M6 8h24l-3 20H9L6 8zm6 0 2-4h8l2 4" fill="currentColor" />
        ) : null}
        {id === "vesper" ? (
          <path d="M14 4h8v4h2v22a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8h2V4z" fill="currentColor" />
        ) : null}
        {id === "orchard" ? (
          <path d="M6 12c0-3 5.4-5 12-5s12 2 12 5v14c0 3-5.4 5-12 5s-12-2-12-5V12zm0 4c2 2.2 6.6 3.5 12 3.5s10-1.3 12-3.5" fill="currentColor" />
        ) : null}
      </svg>
      <span aria-label={labels[id]}>{name}</span>
    </span>
  );
}

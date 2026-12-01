import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { bookHref } from "../config";

export function CopySlot({ id, label, className }: { id: string; label: string; className?: string }) {
  return (
    <p className={className ? `copy-slot ${className}` : "copy-slot"} data-copy-slot={id}>
      <span className="copy-slot-kicker">Supplied copy</span>
      {label}
    </p>
  );
}

export function SampleFlag({ children = "Sample" }: { children?: ReactNode }) {
  return <span className="sample-flag">{children}</span>;
}

export function BookButton({ children = "Book a meeting", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <Link className={className ? `btn ${className}` : "btn"} to={bookHref}>
      {children}
    </Link>
  );
}


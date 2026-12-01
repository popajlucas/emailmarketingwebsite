import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { bookHref, legalLinks, nav, site } from "../config";
import { Logo } from "./Logo";

function useDesktopNav() {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 980px)").matches : true,
  );
  useEffect(() => {
    const media = window.matchMedia("(min-width: 980px)");
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return desktop;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [pathname, hash]);
  return null;
}

export function Shell({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const desktop = useDesktopNav();
  const [open, setOpen] = useState(false);
  const mastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll(".reveal"));
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    document.documentElement.classList.add("motion");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        });
      },
      { threshold: 0.18 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const mast = mastRef.current;
    if (!mast) return;
    const apply = () => document.documentElement.style.setProperty("--menu-top", `${mast.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(mast);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (desktop || !open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [desktop, open]);

  useEffect(() => {
    document.title = pathname.startsWith("/case-studies/") || pathname.startsWith("/work/")
      ? "Illustrative case study — Dobrevo Emails"
      : pathname === "/case-studies" || pathname === "/work"
        ? "Case studies — Dobrevo Emails"
        : pathname.startsWith("/legal")
          ? "Legal draft — Dobrevo Emails"
          : "Dobrevo Emails";
    if (!site.developmentMode) return;
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "noindex, nofollow");
  }, [pathname]);

  const menuOpen = desktop || open;

  return (
    <>
      <ScrollManager />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="mast" ref={mastRef}>
        {site.developmentMode ? (
          <p className="dev-banner">
            Development preview. Case studies, metrics, brands, and contact details are sample content and are not for
            public deployment.
          </p>
        ) : null}
        <header className="nav-bar">
          <div className="container nav-inner">
            <Link className="logo-link" to="/" aria-label="Dobrevo Emails home">
              <Logo />
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Menu"}
            </button>
            <nav
              id="site-menu"
              className={open ? "nav-links open" : "nav-links"}
              aria-label="Primary"
              aria-hidden={menuOpen ? undefined : true}
              inert={menuOpen ? undefined : true}
            >
              {nav.map((item) => {
                const current =
                  hash === item.href.slice(1) ||
                  (item.href === "/#case-studies" && (pathname.startsWith("/case-studies") || pathname.startsWith("/work")));
                return (
                  <Link key={item.href} to={item.href} aria-current={current ? "true" : undefined} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                );
              })}
              <Link className="btn btn-nav" to={bookHref} onClick={() => setOpen(false)}>
                Book a meeting
              </Link>
            </nav>
          </div>
        </header>
      </div>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Logo />
            <p>Email marketing for established ecommerce brands.</p>
            {site.developmentMode ? (
              <p className="footer-note">
                Sample content is on this preview. It is not a record of Dobrevo Emails clients or results.
              </p>
            ) : null}
          </div>
          <div>
            <p className="footer-label">Write</p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className="footer-note">Placeholder address. Confirm before launch.</p>
            <ul className="socials">
              {site.socials.map((name) => (
                <li key={name}>{name} — not connected</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-label">On this page</p>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/case-studies">Case study directory</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="footer-label">Legal drafts</p>
            <ul>
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container colophon">
          <p>© {new Date().getFullYear()} Dobrevo Emails</p>
          <p>Plus Jakarta Sans and Manrope. No stock photography.</p>
        </div>
      </footer>
    </>
  );
}

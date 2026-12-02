import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { bookHref, legalLinks, nav, site } from "../config";
import { BookButton } from "./ui";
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

function SocialIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === "YouTube" ? (
        <path d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM10 15.5v-6.6l5.2 3.3-5.2 3.3z" />
      ) : (
        <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8.2 2.2h.1a1.1 1.1 0 1 0 0 2.2h-.1a1.1 1.1 0 0 0 0-2.2zM12 8.2A3.8 3.8 0 1 0 12 15.8 3.8 3.8 0 0 0 12 8.2z" />
      )}
    </svg>
  );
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
            Development preview. Case studies, metrics, brands, contact details, and the booking calendar are sample
            content and are not for public deployment.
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
        <div className="container footer-close">
          <h2>
            Ready to turn email into your <em>most profitable revenue stream?</em>
          </h2>
          <p>
            Discover the untapped revenue potential within your business. Schedule your free 15-minute email marketing
            audit call with Dobrevo Emails.
          </p>
          <BookButton>Book a meeting</BookButton>
        </div>
        <div className="container footer-grid">
          <div>
            <Logo />
            <p className="footer-statement">We write emails people buy from.</p>
          </div>
          <div>
            <p className="footer-label">Explore</p>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/#philosophy">Our Philosophy</Link>
              </li>
              <li>
                <Link to="/#services">Services</Link>
              </li>
              <li>
                <Link to="/#why">Why Dobrevo Emails</Link>
              </li>
              <li>
                <Link to="/case-studies">Case Studies</Link>
              </li>
              <li>
                <Link to="/#faq">FAQ</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="footer-label">Contact</p>
            <ul>
              <li>
                <Link to={bookHref}>Book a meeting</Link>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="footer-label">Social</p>
            <ul className="socials">
              {site.socials.map((item) => (
                <li key={item.name}>
                  {item.href ? (
                    <a href={item.href}>
                      <SocialIcon name={item.name} />
                      {item.name}
                    </a>
                  ) : (
                    <span>
                      <SocialIcon name={item.name} />
                      {item.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container colophon">
          <p>© {new Date().getFullYear()} Dobrevo Emails. All rights reserved.</p>
          <ul>
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}

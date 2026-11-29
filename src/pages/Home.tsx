import { Link } from "react-router-dom";
import { BookingCalendar } from "../components/Booking";
import { ClientLockup } from "../components/Clients";
import { EmailArt } from "../components/Emails";
import { LogoMark } from "../components/Logo";
import { BookButton, CopySlot, SampleFlag, Shear } from "../components/ui";
import { sampleStudies } from "../content/samples";

export function Home() {
  const feature = sampleStudies[0];
  const rest = sampleStudies.slice(1);
  if (!feature) return null;

  return (
    <>
      <section className="band band-ink hero" id="top">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Dobrevo Emails</p>
            <h1 className="display" data-copy-slot="hero-headline">
              <span className="copy-slot-kicker">Supplied copy</span>
              Hero headline
            </h1>
            <CopySlot id="hero-body" label="Hero supporting paragraph" />
            <div className="actions">
              <BookButton />
              <Link className="btn btn-secondary" to="/#case-studies">
                Case studies
              </Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <LogoMark className="hero-mark" />
            <div className="mail-stack">
              {sampleStudies.map((study) => (
                <EmailArt key={study.slug} id={study.brandId} brand={study.brand} subject={study.subject} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <Shear fill="var(--bone)" />

      <section className="band band-bone" id="showcase">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Showcase</p>
            <h2 className="display display-sm" data-copy-slot="showcase-heading">
              <span className="copy-slot-kicker">Supplied copy</span>
              Showcase heading
            </h2>
            <CopySlot id="showcase-body" label="Credibility bridge" />
          </div>
          <div className="mail-row">
            {sampleStudies.map((study) => (
              <EmailArt key={study.slug} id={study.brandId} brand={study.brand} subject={study.subject} />
            ))}
          </div>
          <div className="logo-row">
            <p>
              <SampleFlag>Sample brands</SampleFlag>
              Demonstration names for layout. Not Dobrevo Emails clients.
            </p>
            <ul>
              {sampleStudies.map((study) => (
                <li key={study.slug}>
                  <ClientLockup id={study.brandId} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band band-white" id="philosophy">
        <div className="container split">
          <div>
            <p className="eyebrow">The practice</p>
            <h2>Our Philosophy</h2>
            <CopySlot id="philosophy-body" label="Philosophy" />
            <BookButton />
          </div>
          <div className="philosophy-art" aria-hidden="true">
            <LogoMark className="philosophy-mark" />
            <span />
          </div>
        </div>
      </section>
      <Shear fill="var(--ink)" flip />

      <section className="band band-ink services" id="services">
        <div className="container split">
          <div>
            <p className="eyebrow">Services</p>
            <h2>
              What We Offer — <em>Email Marketing</em>
            </h2>
            <CopySlot id="services-body" label="The offer" />
            <BookButton />
          </div>
          <div className="offer-panel">
            <p className="offer-word">Email</p>
            <CopySlot id="services-aside" label="What sits beside the offer" />
          </div>
        </div>
      </section>
      <Shear fill="var(--bone)" />

      <section className="band band-bone" id="why">
        <div className="container split split-start">
          <div>
            <p className="eyebrow">The difference</p>
            <h2>Why Dobrevo Emails</h2>
          </div>
          <CopySlot id="why-body" label="Why Dobrevo" />
        </div>
      </section>

      <section className="band band-white" id="case-studies">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Work</p>
            <h2>Case Studies</h2>
            <CopySlot id="cases-intro" label="Case study introduction" />
          </div>
          <Link className="study-feature" to={`/work/${feature.slug}`}>
            <div>
              <SampleFlag />
              <p className="eyebrow">{feature.sector}</p>
              <h3>{feature.brand}</h3>
              <p className="study-title">{feature.title}</p>
            </div>
            <div>
              <p className="study-metric">{feature.metric}</p>
              <p>{feature.metricLabel}</p>
              <p className="study-more">View sample</p>
            </div>
          </Link>
          <div className="study-grid">
            {rest.map((study) => (
              <Link key={study.slug} className="study-card" to={`/work/${study.slug}`}>
                <SampleFlag />
                <p className="eyebrow">{study.sector}</p>
                <h3>{study.brand}</h3>
                <p className="study-title">{study.title}</p>
                <p className="study-metric">{study.metric}</p>
                <p>{study.metricLabel}</p>
                <p className="study-more">View sample</p>
              </Link>
            ))}
          </div>
          <p className="section-link">
            <Link to="/work">Open the case study directory</Link>
          </p>
        </div>
      </section>
      <Shear fill="var(--ink)" flip />

      <section className="band band-ink" id="book">
        <div className="container split">
          <div>
            <p className="eyebrow">15-minute audit</p>
            <h2>Book a Meeting</h2>
            <div className="angelo">
              <img src="/brand/angelo.svg" width="96" height="96" alt="" />
              <div>
                <h3>Angelo</h3>
                <p className="footer-note">Placeholder portrait. Neutral grey, not a photograph.</p>
              </div>
            </div>
            <CopySlot id="book-intro" label="Booking introduction" />
          </div>
          <BookingCalendar />
        </div>
      </section>
      <Shear fill="var(--bone)" />

      <section className="band band-bone" id="faq">
        <div className="container faq-layout">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>Frequently Asked Questions</h2>
          </div>
          <CopySlot id="faq-body" label="Questions and answers" />
        </div>
      </section>
    </>
  );
}

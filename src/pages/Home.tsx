import { Link } from "react-router-dom";
import { BookingCalendar } from "../components/Booking";
import { CampaignRail } from "../components/Emails";
import { Midas } from "../components/Midas";
import { BookButton, CopySlot, SampleFlag, Shear } from "../components/ui";
import { sampleStudies } from "../content/samples";

export function Home() {
  const feature = sampleStudies[0];
  const rest = sampleStudies.slice(1);
  if (!feature) return null;

  return (
    <>
      <section className="band band-ink hero reveal" id="top">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Dobrevo Emails</p>
            <h1 className="display">
              We help established e-commerce brands turn email marketing into their{" "}
              <em>most profitable revenue stream.</em>
            </h1>
            <div className="hero-support">
              <p>Stop wasting time and money on faulty and ineffective email campaigns.</p>
              <p>
                Sit back and watch your CLV skyrocket, your reliance on paid acquisition fall and your
                conversion rate jump with Dobrevo Emails. We write emails people buy from.
              </p>
            </div>
            <div className="proof">
              <p className="proof-note">
                <SampleFlag>Unverified</SampleFlag>
                Development figures. Not audited.
              </p>
              <div className="proof-row">
                <p>
                  <span>Trusted by</span>
                  <strong>150+</strong>
                  <span>brands</span>
                </p>
                <p>
                  <strong>$270M+</strong>
                  <span>generated for our clients</span>
                </p>
              </div>
            </div>
            <div className="actions">
              <BookButton />
              <Link className="btn btn-secondary" to="/work">
                Explore case studies
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <Midas />
          </div>
        </div>
      </section>
      <Shear fill="var(--bone)" />

      <section className="band band-bone showcase reveal" id="showcase">
        <div className="container">
          <div className="showcase-head">
            <h2>Selected concept email designs</h2>
            <p>
              <SampleFlag>Concept</SampleFlag>
              Fictional brands. Not Dobrevo Emails clients.
            </p>
          </div>
          <CampaignRail />
        </div>
      </section>

      <section className="band band-white philosophy reveal" id="philosophy">
        <div className="container philosophy-layout">
          <div className="phil-head">
            <h2>Our Philosophy</h2>
            <p className="unverified-line">
              <SampleFlag>Unverified</SampleFlag>
              Historical claims below are not audited.
            </p>
            <p>
              Here at Dobrevo Emails, we are 100% results-oriented. We've helped generate millions of
              dollars in email ROI, turned email into the top sales channel for our clients and designed
              industry-leading retention systems that would blow your mind. We aim to do email better than
              anyone else.
            </p>
            <p>
              Our philosophy is rooted in a culture of lateral thinking, first-principles psychology,
              constant iteration and ruthless execution. Our emails are meticulously and strategically
              engineered to generate spectacular results for our ambitious clients.
            </p>
          </div>
          <div className="phil-panels">
            <article className="principle">
              <p className="principle-no">01</p>
              <div>
                <h3>Ruthless Execution.</h3>
                <p>
                  Work begins immediately. Core deliverables are set within 5 days, foundational emails are
                  written within 10–14 days and all without compromising on quality.
                </p>
              </div>
            </article>
            <article className="principle">
              <p className="principle-no">02</p>
              <div>
                <h3>Constant Iteration.</h3>
                <p>
                  Nothing is considered perfect. Continuous testing, refinement and optimisation are
                  non-negotiable. What works is amplified. What doesn't is corrected or discarded.
                </p>
              </div>
            </article>
            <article className="principle">
              <p className="principle-no">03</p>
              <div>
                <h3>Lateral Thinking.</h3>
                <p>
                  Conventional doesn't stand out. We find unconventional, indirect ways to earn opens, clicks
                  and conversions instead of relying just on standard playbook tactics. This gives our emails
                  an irreplicable edge.
                </p>
              </div>
            </article>
            <article className="principle">
              <p className="principle-no">04</p>
              <div>
                <h3>First-Principles Psychology.</h3>
                <p>
                  Email campaigns are built around fundamental human behaviours rather than short-term
                  tactics. Every message is engineered to capture attention, influence decisions, inspire
                  action and build trust through a deep understanding of human psychology.
                </p>
              </div>
            </article>
          </div>
          <div className="phil-foot">
            <p className="phil-honour">
              This could be you: it would be our honour to find out. Schedule your free audit call below:
            </p>
            <BookButton>Speak to our team today</BookButton>
          </div>
        </div>
      </section>
      <Shear fill="var(--ink)" flip />

      <section className="band band-ink services reveal" id="services">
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

      <section className="band band-bone reveal" id="why">
        <div className="container split split-start">
          <div>
            <p className="eyebrow">The difference</p>
            <h2>Why Dobrevo Emails</h2>
          </div>
          <CopySlot id="why-body" label="Why Dobrevo" />
        </div>
      </section>

      <section className="band band-white reveal" id="case-studies">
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

      <section className="band band-ink reveal" id="book">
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

      <section className="band band-bone reveal" id="faq">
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

import { Link } from "react-router-dom";
import { BookingCalendar } from "../components/Booking";
import { CasePillars } from "../components/CasePillars";
import { CampaignRail } from "../components/Emails";
import { Midas } from "../components/Midas";
import { FaqList } from "../components/Faq";
import { BookButton } from "../components/ui";
import { bookingConfig } from "../booking/config";
import { site } from "../config";
import { comparisonCriteria, sampleStudies } from "../content/samples";

const capabilities = [
  "Email marketing strategy.",
  "Campaign copywriting and design.",
  "Automated email flows.",
  "Segmentation and personalisation.",
  "Deliverability and infrastructure.",
  "A/B testing and optimisation.",
  "Performance tracking and reporting.",
];

const outside = [
  "Paid advertising.",
  "Website design and development.",
  "Social media management.",
  "General content creation outside email.",
  "Influencer marketing.",
  "Public relations.",
];

function Mark() {
  return (
    <span className="qualify-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M5 12.5 9.2 16.7 19 7" />
      </svg>
    </span>
  );
}

function CompareMark({ tone }: { tone: "yes" | "no" }) {
  if (tone === "no" && !site.developmentMode) {
    return <span className="varies">Varies</span>;
  }
  return (
    <span className={tone === "yes" ? "mark mark-yes" : "mark mark-no"}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {tone === "yes" ? <path d="M5 12.5 9.2 16.7 19 7" /> : <path d="M6 6 18 18M18 6 6 18" />}
      </svg>
      <span className="sr-only">
        {tone === "yes" ? "Shown in the development preview" : "Demonstration contrast, not a verified finding"}
      </span>
    </span>
  );
}

export function Home() {
  return (
    <>
      <section className="band band-ink hero reveal" id="top">
        <div className="hero-stage">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Dobrevo Emails</p>
              <h1 className="display">
                We help established <span className="nowrap">e-commerce</span> brands turn email marketing into their{" "}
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
                <div className="proof-row">
                  <p>
                    <strong>150+</strong>
                    <span>Trusted by brands</span>
                  </p>
                  <p>
                    <strong>$270M+</strong>
                    <span>generated for our clients</span>
                  </p>
                </div>
              </div>
              <div className="actions">
                <BookButton />
                <Link className="btn btn-secondary" to="/case-studies">
                  Explore case studies
                </Link>
              </div>
            </div>
            <div className="hero-art">
              <Midas />
            </div>
          </div>
        </div>
        <div className="hero-gallery" id="showcase">
          <CampaignRail />
        </div>
      </section>

      <section className="band band-white philosophy reveal" id="philosophy">
        <div className="container philosophy-layout">
          <div className="phil-head">
            <h2>Our Philosophy</h2>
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
      <section className="band band-ink services reveal" id="services">
        <div className="container offer-layout">
          <div className="offer-main">
            <p className="eyebrow">What we offer</p>
            <h2>Email Marketing</h2>
            <p className="offer-line">Emails. Just emails.</p>
            <p>
              We specialise exclusively in email marketing, building and optimising retention systems designed
              to turn your existing audience into a consistent and profitable revenue stream.
            </p>
            <p>
              From strategy and copywriting to design, implementation, testing and optimisation, we handle every
              aspect of your email marketing so you can focus on growing your business.
            </p>
            <ul className="capability-list">
              {capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="offer-out">
            <h3>Excellence demands focus.</h3>
            <p>We don't spread our expertise across dozens of services. We dedicate our attention to mastering email marketing.</p>
            <ul className="outside-list">
              {outside.map((item) => (
                <li key={item}>
                  <svg className="mark mark-no" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6 18 18M18 6 6 18" />
                  </svg>
                  <span className="sr-only">Not offered. </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="offer-cta">
            <BookButton>Speak to our team today</BookButton>
          </div>
        </div>
      </section>

      <section className="band band-white why reveal" id="why">
        <div className="container">
          <div className="why-head">
            <p className="eyebrow">Why Dobrevo Emails</p>
            <h2>
              We aren't another <span className="nowrap">run-of-the-mill</span> agency
            </h2>
          </div>
          <div className="why-layout">
            <div className="compare-wrap">
              <table className={site.developmentMode ? "compare compare-demo" : "compare"}>
                <caption className="sr-only">
                  {site.developmentMode
                    ? "Development preview comparison. Green ticks and red crosses illustrate a contrast for review. They are not audited findings. The 30 to 90 day row is a target, not a guarantee."
                    : "Proposed Dobrevo Emails operating model. Other agencies vary. The 30 to 90 day row is a target, not a guarantee."}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Comparison</th>
                    <th scope="col">Dobrevo Emails</th>
                    <th scope="col">Other agencies</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonCriteria.map((criterion) => (
                    <tr key={criterion}>
                      <th scope="row">{criterion}</th>
                      <td data-label="Dobrevo Emails">
                        <CompareMark tone="yes" />
                      </td>
                      <td data-label="Other agencies">
                        <CompareMark tone="no" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="why-copy">
              <p>
                Unlike other agencies, we do one thing and we do it with a <strong>monastic focus</strong> — email.
                If you want an agency that offers a full-service solution for everything that won’t move the needle
                forward, we’re not for you.
              </p>
              <p>
                If you want an agency that feels in-house, tailors communication to each client and lets you see
                email results and progress with <strong>just two clicks</strong> at any time, then we are the agency
                for you.
              </p>
              <p>If this is what you're looking for, then schedule your free audit call below.</p>
              <BookButton>Speak with our team today</BookButton>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-ink cases reveal" id="case-studies">
        <div className="container">
          <div className="cases-head">
            <p className="eyebrow">Our Case Studies</p>
            <h2>They wanted results, we gave it to them.</h2>
          </div>
          <CasePillars studies={sampleStudies} />
          <div className="actions cases-actions">
            <BookButton>Book a meeting</BookButton>
            <Link className="btn btn-secondary" to="/case-studies">
              See all case studies
            </Link>
          </div>
        </div>
      </section>

      <section className="band band-white book reveal" id="book">
        <div className="container book-layout">
          <div className="book-intro">
            <img className="angelo" src={bookingConfig.avatar} width="136" height="136" alt="Angelo" />
            <p className="eyebrow">Schedule your call with Angelo</p>
            <h2>Free 15-Minute Email Marketing Audit Call</h2>
            <p>
              By the end of this audit call, you will have a clear understanding of the untapped revenue potential
              within your business and the next steps you can take to generate consistent, reliable revenue through
              strategic email marketing.
            </p>
            <p>
              We'll identify missed revenue opportunities, areas for improvement and how you can turn more subscribers
              into loyal, repeat customers without increasing your advertising spend.
            </p>
            <p>
              Find a time on Angelo’s calendar to schedule your free audit call today. We look forward to speaking with
              you soon!
            </p>
          </div>
          <BookingCalendar />
          <div className="book-qualify">
            <h3>This audit call is perfect for:</h3>
            <ul>
              <li>
                <Mark />
                <span>
                  Businesses looking to turn their email list into a <strong>consistent and profitable revenue stream</strong>.
                </span>
              </li>
              <li>
                <Mark />
                <span>
                  Businesses looking to increase <strong>customer lifetime value</strong> and generate more repeat purchases.
                </span>
              </li>
              <li>
                <Mark />
                <span>
                  Businesses looking to understand their <strong>untapped revenue potential</strong> through email marketing and automation.
                </span>
              </li>
              <li>
                <Mark />
                <span>
                  Businesses looking to capitalise on <strong>major seasonal sales opportunities</strong> such as Black Friday, Cyber Monday, Christmas and New Year’s Day through high-converting, strategically timed email campaigns.
                </span>
              </li>
              <li>
                <Mark />
                <span>
                  Businesses looking to implement <strong>high-converting email campaigns</strong> and automated flows.
                </span>
              </li>
              <li>
                <Mark />
                <span>
                  Businesses looking to increase <strong>customer retention</strong> and reduce their reliance on paid advertising.
                </span>
              </li>
              <li>
                <Mark />
                <span>
                  Businesses looking to <strong>maximise revenue</strong> from their existing traffic and customer base.
                </span>
              </li>
              <li>
                <Mark />
                <span>
                  Businesses looking for a reliable email marketing agency that will <strong>make their company a priority</strong>.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band band-bone faq reveal" id="faq">
        <div className="container faq-layout">
          <div>
            <p className="eyebrow">Your questions, answered</p>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqList />
        </div>
      </section>
    </>
  );
}

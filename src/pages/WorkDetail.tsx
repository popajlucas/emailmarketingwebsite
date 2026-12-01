import { Link, useParams } from "react-router-dom";
import { CampaignBody } from "../components/Emails";
import { ClientLockup } from "../components/Clients";
import { BookButton, SampleFlag } from "../components/ui";
import { campaignsFor, studyBySlug } from "../content/samples";
import { NotFound } from "./NotFound";

export function WorkDetail() {
  const { slug } = useParams();
  const study = studyBySlug(slug);
  if (!study) return <NotFound />;
  const emails = campaignsFor(study.brandId);
  const lead = emails[0];

  return (
    <article className={`band band-bone page study-page study-page-${study.brandId}`}>
      <div className="container">
        <p className="back">
          <Link to="/case-studies">All demonstration case studies</Link>
        </p>
        <p className="sample-banner">
          <SampleFlag>Illustrative</SampleFlag>
          {study.brand} is fictional. Every figure on this page is a model. This is not a Dobrevo Emails client result.
        </p>
        <header className="study-hero">
          <div>
            <ClientLockup id={study.brandId} />
            <p className="eyebrow">{study.sector}</p>
            <h1>{study.title}</h1>
            <p className="lede">{study.overview}</p>
          </div>
          <div className="study-hero-result">
            {lead ? <img src={lead.image} alt={lead.imageAlt} /> : null}
            <p className="detail-metric">
              <strong>{study.metric}</strong>
              <span>{study.metricLabel}</span>
            </p>
          </div>
        </header>

        <section className="study-block">
          <h2>The challenge</h2>
          <p>{study.challenge}</p>
        </section>
        <section className="study-block">
          <h2>The strategy</h2>
          <p>{study.strategy}</p>
        </section>
        <section className="study-block">
          <h2>Implementation</h2>
          <ol>
            {study.implementation.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <section className="study-block">
          <h2>Illustrative results</h2>
          <div className="result-grid">
            {study.results.map((result) => (
              <figure key={result.label} className="result-card">
                <strong>{result.figure}</strong>
                <figcaption>{result.label}</figcaption>
                <div className="result-bars" aria-hidden="true">
                  <span style={{ width: `${Math.min(100, (result.from / Math.max(result.from, result.to, 1)) * 100)}%` }} />
                  <span style={{ width: `${Math.min(100, (result.to / Math.max(result.from, result.to, 1)) * 100)}%` }} />
                </div>
                <p>
                  {result.from}
                  {result.unit} to {result.to}
                  {result.unit}. {result.detail}
                </p>
              </figure>
            ))}
          </div>
        </section>
        <section className="study-block">
          <h2>Creative showcase</h2>
          <p className="study-note">Concept emails for this fictional brand. Not client work.</p>
          <div className="study-emails">
            {emails.map((campaign) => (
              <CampaignBody key={campaign.id} campaign={campaign} />
            ))}
          </div>
        </section>
        <section className="study-block">
          <h2>Conclusion</h2>
          <p>{study.conclusion}</p>
          <BookButton>Book a meeting</BookButton>
        </section>
      </div>
    </article>
  );
}

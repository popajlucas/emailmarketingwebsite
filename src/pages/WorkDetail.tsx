import { Link, useParams } from "react-router-dom";
import { EmailArt } from "../components/Emails";
import { SampleFlag } from "../components/ui";
import { studyBySlug } from "../content/samples";
import { NotFound } from "./NotFound";

export function WorkDetail() {
  const { slug } = useParams();
  const study = studyBySlug(slug);
  if (!study) return <NotFound />;

  return (
    <article className="band band-bone page">
      <div className="container">
        <p className="back">
          <Link to="/work">All sample case studies</Link>
        </p>
        <p className="sample-banner">
          <SampleFlag>Sample case study</SampleFlag>
          {study.brand} is fictional. {study.metricLabel}. This is not a Dobrevo Emails client result.
        </p>
        <header className="detail-hero">
          <div>
            <p className="eyebrow">{study.sector}</p>
            <h1>{study.brand}</h1>
            <p className="study-title">{study.title}</p>
            <p className="lede">{study.summary}</p>
          </div>
          <p className="detail-metric">
            <strong>{study.metric}</strong>
            <span>{study.metricLabel}</span>
          </p>
        </header>
        <div className="detail-layout">
          <EmailArt id={study.brandId} brand={study.brand} subject={study.subject} />
          <div>
            <h2>What this sample shows</h2>
            <ol>
              {study.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
            <p className="subject-line">
              <span>Subject in the sample</span>
              {study.subject}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

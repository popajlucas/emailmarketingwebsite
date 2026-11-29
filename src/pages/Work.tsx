import { Link } from "react-router-dom";
import { ClientLockup } from "../components/Clients";
import { SampleFlag } from "../components/ui";
import { sampleStudies } from "../content/samples";

export function Work() {
  return (
    <article className="band band-bone page">
      <div className="container">
        <p className="eyebrow">Directory</p>
        <h1>Case Studies</h1>
        <p className="sample-banner">
          <SampleFlag>Sample</SampleFlag>
          Three fictional brands. The metrics are illustrative and are not Dobrevo Emails results.
        </p>
        <div className="directory">
          {sampleStudies.map((study) => (
            <Link key={study.slug} className="directory-row" to={`/work/${study.slug}`}>
              <ClientLockup id={study.brandId} />
              <div>
                <h2>{study.title}</h2>
                <p>{study.summary}</p>
              </div>
              <p className="study-metric">{study.metric}</p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

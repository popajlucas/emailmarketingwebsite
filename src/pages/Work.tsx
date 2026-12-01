import { Link } from "react-router-dom";
import { ClientLockup } from "../components/Clients";
import { BookButton, SampleFlag } from "../components/ui";
import { campaignsFor, sampleStudies } from "../content/samples";

export function Work() {
  return (
    <article className="band band-bone page">
      <div className="container">
        <p className="eyebrow">Directory</p>
        <h1>Case Studies</h1>
        <p className="sample-banner">
          <SampleFlag>Illustrative</SampleFlag>
          Three fictional brands. The strategies and figures are models for the layout. They are not Dobrevo Emails client results.
        </p>
        <div className="directory">
          {sampleStudies.map((study) => {
            const image = campaignsFor(study.brandId)[0];
            return (
              <Link key={study.slug} className={`directory-feature directory-${study.brandId}`} to={`/case-studies/${study.slug}`}>
                {image ? <img src={image.image} alt="" /> : null}
                <div>
                  <ClientLockup id={study.brandId} />
                  <h2>{study.title}</h2>
                  <p>{study.summary}</p>
                  <p className="study-more">Read case study</p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="actions">
          <BookButton>Book a meeting</BookButton>
        </div>
      </div>
    </article>
  );
}

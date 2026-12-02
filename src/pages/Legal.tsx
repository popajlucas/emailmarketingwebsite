import { Link, useParams } from "react-router-dom";
import { business } from "../config";
import { legalPages, type LegalSlug } from "../content/legal";
import { NotFound } from "./NotFound";

export function Legal() {
  const { page } = useParams();
  if (!page || !(page in legalPages)) return <NotFound />;
  const doc = legalPages[page as LegalSlug];

  return (
    <article className="band band-bone page">
      <div className="container legal">
        <p className="eyebrow">{doc.kicker}</p>
        <h1>{doc.title}</h1>
        <p className="lede">
          This is a development draft. It is not an approved policy, and it does not claim legal compliance. Replace it
          with approved wording before public deployment.
        </p>
        <dl className="legal-facts">
          <div>
            <dt>Legal name</dt>
            <dd>{business.legalName}</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>{business.contactEmail}</dd>
          </div>
          <div>
            <dt>Registration</dt>
            <dd>{business.registrationNumber || "Not confirmed"}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>{business.registeredAddress || "Not confirmed"}</dd>
          </div>
          <div>
            <dt>Jurisdiction</dt>
            <dd>{business.jurisdiction || "Not confirmed"}</dd>
          </div>
        </dl>
        <ol>
          {doc.sections.map((section) => (
            <li key={section}>
              <h2>{section}</h2>
              <p>Reserved for approved legal copy.</p>
            </li>
          ))}
        </ol>
        <p>
          <Link to="/">Back to the homepage</Link>
        </p>
      </div>
    </article>
  );
}

import { Link, useParams } from "react-router-dom";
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
          This is a layout draft. It is not legal text, and it must be replaced with approved wording before public
          deployment.
        </p>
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

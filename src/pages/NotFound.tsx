import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <article className="band band-bone page">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="lede">That address is not part of this site.</p>
        <div className="actions">
          <Link className="btn" to="/">
            Homepage
          </Link>
          <Link className="btn btn-secondary" to="/case-studies">
            Case studies
          </Link>
        </div>
      </div>
    </article>
  );
}

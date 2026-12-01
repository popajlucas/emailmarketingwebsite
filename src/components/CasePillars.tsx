import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClientLockup } from "./Clients";
import { SampleFlag } from "./ui";
import { campaignsFor, type SampleStudy } from "../content/samples";

export function CasePillars({ studies }: { studies: SampleStudy[] }) {
  const [active, setActive] = useState(0);
  const [stacked, setStacked] = useState(() => window.matchMedia("(max-width: 979px)").matches);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 979px)");
    const apply = () => setStacked(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <div className={stacked ? "pillars is-stacked" : "pillars"}>
      {studies.map((study, index) => {
        const open = stacked || index === active;
        const image = campaignsFor(study.brandId)[0];
        return (
          <article
            key={study.slug}
            className={open ? `pillar is-open pillar-${study.brandId}` : `pillar pillar-${study.brandId}`}
            onMouseEnter={() => {
              if (!stacked) setActive(index);
            }}
            onFocusCapture={() => {
              if (!stacked) setActive(index);
            }}
          >
            <button
              type="button"
              className="pillar-spine"
              aria-expanded={open}
              tabIndex={stacked || open ? -1 : 0}
              onClick={() => setActive(index)}
            >
              <span className="pillar-spine-name">{study.brand}</span>
            </button>
            <div className="pillar-body">
              <div className="pillar-copy">
                <ClientLockup id={study.brandId} />
                <p className="pillar-flag">
                  <SampleFlag>Illustrative</SampleFlag>
                </p>
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
                <Link className="btn btn-secondary" to={`/case-studies/${study.slug}`} tabIndex={open ? 0 : -1}>
                  Read case study
                </Link>
              </div>
              {image ? (
                <img src={image.image} alt={image.imageAlt} />
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

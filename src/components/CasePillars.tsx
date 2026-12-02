import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClientLockup } from "./Clients";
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
            className={open ? "pillar is-open" : "pillar"}
            onMouseEnter={() => {
              if (!stacked) setActive(index);
            }}
            onFocusCapture={() => {
              if (!stacked) setActive(index);
            }}
          >
            <div className="pillar-copy">
              <div className="pillar-copy-inner">
                <ClientLockup id={study.brandId} />
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
                <Link className="btn" to={`/case-studies/${study.slug}`} tabIndex={open ? 0 : -1}>
                  Read case study
                </Link>
              </div>
            </div>
            <button
              type="button"
              className="pillar-face"
              aria-expanded={open}
              aria-label={open ? `${study.brand}, selected` : `Show the ${study.brand} case study`}
              tabIndex={stacked ? -1 : 0}
              onClick={() => setActive(index)}
            >
              {image ? <img src={image.image} alt="" /> : null}
              <span>{study.brand}</span>
            </button>
          </article>
        );
      })}
    </div>
  );
}

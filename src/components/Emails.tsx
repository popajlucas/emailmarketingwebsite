import { useEffect, useId, useRef, useState } from "react";
import type { BrandId } from "../content/samples";
import { campaigns, campaignsFor, type Campaign } from "../content/samples";
import { SampleFlag } from "./ui";

export function CampaignBody({ campaign }: { campaign: Campaign }) {
  const photo = <img src={campaign.image} alt={campaign.imageAlt} />;

  if (campaign.id === "sable-still") {
    return (
      <div className={`em em-sable em-${campaign.id}`}>
        <p className="em-brand">Sable Form</p>
        {photo}
        <div className="em-overlay">
          <p className="em-kicker">{campaign.kicker}</p>
          <p className="em-title">{campaign.headline}</p>
        </div>
        <p className="em-body">{campaign.body}</p>
        <p className="em-cta">{campaign.cta}</p>
      </div>
    );
  }

  if (campaign.id === "sable-cut") {
    return (
      <div className={`em em-sable em-${campaign.id}`}>
        <p className="em-kicker">{campaign.kicker}</p>
        <p className="em-title">{campaign.headline}</p>
        <p className="em-body">{campaign.body}</p>
        {photo}
        <p className="em-cta">{campaign.cta}</p>
      </div>
    );
  }

  if (campaign.id === "sable-welcome") {
    return (
      <div className={`em em-sable em-${campaign.id}`}>
        <p className="em-brand">Sable Form</p>
        <p className="em-kicker">{campaign.kicker}</p>
        <p className="em-title">{campaign.headline}</p>
        <p className="em-body">{campaign.body}</p>
        {photo}
        <p className="em-sign">— The cut room</p>
      </div>
    );
  }

  if (campaign.id === "vesper-bottle") {
    return (
      <div className={`em em-vesper em-${campaign.id}`}>
        <p className="em-brand">Vesper Room</p>
        {photo}
        <p className="em-kicker">{campaign.kicker}</p>
        <p className="em-title">{campaign.headline}</p>
        <p className="em-body">{campaign.body}</p>
        <p className="em-cta">{campaign.cta}</p>
      </div>
    );
  }

  if (campaign.id === "vesper-note") {
    return (
      <div className={`em em-vesper em-${campaign.id}`}>
        <div className="em-split">
          {photo}
          <div>
            <p className="em-kicker">{campaign.kicker}</p>
            <p className="em-title">{campaign.headline}</p>
          </div>
        </div>
        <p className="em-body">{campaign.body}</p>
        <ol>
          <li>Skin, not fabric.</li>
          <li>One place, not three.</li>
          <li>Give it an hour.</li>
        </ol>
        <p className="em-cta">{campaign.cta}</p>
      </div>
    );
  }

  if (campaign.id === "vesper-evening") {
    return (
      <div className={`em em-vesper em-${campaign.id}`}>
        <p className="em-kicker">{campaign.kicker}</p>
        <p className="em-title">{campaign.headline}</p>
        {photo}
        <p className="em-body">{campaign.body}</p>
        <p className="em-cta">{campaign.cta}</p>
      </div>
    );
  }

  if (campaign.id === "orchard-out") {
    return (
      <div className={`em em-orchard em-${campaign.id}`}>
        <p className="em-brand">Orchard Tin</p>
        <div className="em-split">
          {photo}
          <div>
            <p className="em-kicker">{campaign.kicker}</p>
            <p className="em-title">{campaign.headline}</p>
          </div>
        </div>
        <p className="em-body">{campaign.body}</p>
        <p className="em-cta">{campaign.cta}</p>
      </div>
    );
  }

  if (campaign.id === "orchard-plan") {
    return (
      <div className={`em em-orchard em-${campaign.id}`}>
        <p className="em-kicker">{campaign.kicker}</p>
        <p className="em-title">{campaign.headline}</p>
        <ol className="em-steps">
          <li>Remind</li>
          <li>Refill</li>
          <li>Arrive</li>
        </ol>
        {photo}
        <p className="em-body">{campaign.body}</p>
        <p className="em-cta">{campaign.cta}</p>
      </div>
    );
  }

  return (
    <div className={`em em-orchard em-${campaign.id}`}>
      <p className="em-kicker">{campaign.kicker}</p>
      <p className="em-title">{campaign.headline}</p>
      <p className="em-body">{campaign.body}</p>
      <ol>
        <li>Morning</li>
        <li>The long afternoon</li>
        <li>A day of travel</li>
      </ol>
      {photo}
      <p className="em-cta">{campaign.cta}</p>
    </div>
  );
}

export function CampaignRail() {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const open = campaigns.find((campaign) => campaign.id === openId) ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <div className="rail-wrap">
        <div className="rail">
          {["sable-still", "vesper-bottle", "orchard-out", "sable-cut", "vesper-note", "orchard-plan", "sable-welcome", "vesper-evening", "orchard-how"]
            .map((id) => campaigns.find((item) => item.id === id))
            .filter((item): item is Campaign => Boolean(item))
            .map((campaign) => (
            <article key={campaign.id} className={`rail-card rail-${campaign.brandId}`}>
              <button type="button" onClick={() => setOpenId(campaign.id)} aria-haspopup="dialog">
                <span className="rail-flag">Concept · {campaign.kind}</span>
                <span className="rail-frame" aria-hidden="true">
                  <CampaignBody campaign={campaign} />
                </span>
                <span className="rail-meta">
                  <strong>{campaign.brand}</strong>
                  {campaign.subject}
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
      <dialog
        ref={dialogRef}
        className="campaign-dialog"
        aria-labelledby={titleId}
        onClose={() => setOpenId(null)}
      >
        {open ? (
          <div className="campaign-dialog-inner">
            <header>
              <SampleFlag>Concept</SampleFlag>
              <p id={titleId}>
                {open.brand}. {open.subject}
              </p>
              <button type="button" onClick={() => dialogRef.current?.close()}>
                Close
              </button>
            </header>
            <p className="campaign-note">
              Demonstration campaign for a fictional brand. Not a Dobrevo Emails client.
            </p>
            <CampaignBody campaign={open} />
          </div>
        ) : null}
      </dialog>
    </>
  );
}

export function EmailArt({ id, brand, subject }: { id: BrandId; brand: string; subject: string }) {
  const campaign = campaignsFor(id).find((item) => item.subject === subject) ?? campaignsFor(id)[0];
  if (!campaign) return null;
  return (
    <div className="detail-email" data-brand={brand}>
      <CampaignBody campaign={campaign} />
    </div>
  );
}

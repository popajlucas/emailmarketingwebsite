import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { BrandId } from "../content/samples";
import { campaigns, campaignsFor, type Campaign } from "../content/samples";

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

const galleryOrder = [
  "sable-still",
  "orchard-out",
  "vesper-bottle",
  "sable-cut",
  "vesper-evening",
  "orchard-plan",
  "vesper-note",
  "orchard-how",
  "sable-welcome",
];

export function CampaignRail() {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, x: 0, scroll: 0, moved: false, lastX: 0, lastT: 0, velocity: 0 });
  const frame = useRef(0);
  const titleId = useId();
  const open = campaigns.find((campaign) => campaign.id === openId) ?? null;
  const gallery = galleryOrder
    .map((id) => campaigns.find((item) => item.id === id))
    .filter((item): item is Campaign => Boolean(item));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollLeft = 72;
    return () => cancelAnimationFrame(frame.current);
  }, []);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    drag.current = {
      active: true,
      x: event.clientX,
      scroll: el.scrollLeft,
      moved: false,
      lastX: event.clientX,
      lastT: event.timeStamp,
      velocity: 0,
    };
    el.setPointerCapture(event.pointerId);
    el.classList.add("is-dragging");
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = event.clientX - state.x;
    if (Math.abs(dx) > 6) state.moved = true;
    if (!state.moved) return;
    el.scrollLeft = state.scroll - dx;
    const dt = Math.max(16, event.timeStamp - state.lastT);
    state.velocity = (state.lastX - event.clientX) / dt;
    state.lastX = event.clientX;
    state.lastT = event.timeStamp;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active) return;
    state.active = false;
    const el = scrollerRef.current;
    if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
    el?.classList.remove("is-dragging");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduced || Math.abs(state.velocity) < 0.05) return;
    let velocity = Math.max(-24, Math.min(24, state.velocity * 16));
    const step = () => {
      velocity *= 0.92;
      el.scrollLeft += velocity;
      if (Math.abs(velocity) > 0.4) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.round(el.clientWidth * 0.55);
    if (event.key === "ArrowRight") {
      el.scrollBy({ left: distance, behavior: "smooth" });
      event.preventDefault();
    }
    if (event.key === "ArrowLeft") {
      el.scrollBy({ left: -distance, behavior: "smooth" });
      event.preventDefault();
    }
  }

  return (
    <>
      <p className="drag-hint" id="gallery-hint">
        Drag to see more
      </p>
      <div
        className="strip"
        ref={scrollerRef}
        tabIndex={0}
        role="region"
        aria-label="Concept email designs"
        aria-describedby="gallery-hint"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        onClickCapture={(event) => {
          if (!drag.current.moved) return;
          event.preventDefault();
          event.stopPropagation();
          drag.current.moved = false;
        }}
      >
        {gallery.map((campaign) => (
          <button
            key={campaign.id}
            type="button"
            className={`strip-mail strip-${campaign.id}`}
            aria-haspopup="dialog"
            aria-label={`${campaign.brand}. ${campaign.subject}`}
            onClick={() => setOpenId(campaign.id)}
          >
            <span className="strip-scale" aria-hidden="true">
              <CampaignBody campaign={campaign} />
            </span>
          </button>
        ))}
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
              <p id={titleId}>
                {open.brand}. {open.subject}
              </p>
              <button type="button" onClick={() => dialogRef.current?.close()}>
                Close
              </button>
            </header>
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

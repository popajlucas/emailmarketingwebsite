export function Midas() {
  return (
    <figure className="midas">
      <img
        src="/brand/midas.png"
        alt="King Midas in royal blue and gold. His hand meets an envelope, and the paper turns to gold from that point."
      />
      <span className="midas-sheen" aria-hidden="true" />
    </figure>
  );
}

export function TouchField() {
  return (
    <svg className="touch-field" viewBox="0 0 560 400" aria-hidden="true">
      <polygon points="24,96 300,48 332,332 40,368" fill="#F8F4E9" />
      <polygon points="168,64 520,16 536,312 196,356" fill="#E5B849" />
      <polygon points="340,88 520,52 530,210 356,240" fill="#A8792D" />
    </svg>
  );
}

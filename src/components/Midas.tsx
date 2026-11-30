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
      <polygon points="70,24 560,0 530,400 0,352" fill="#223D66" />
      <polygon points="48,118 300,86 324,312 64,342" fill="#F8F4E9" />
      <polygon points="176,104 392,74 412,304 196,332" fill="#E5B849" />
    </svg>
  );
}

const items = [
  'Gratis verzending vanaf €50',
  '30 dagen bedenktijd',
  'Veilig betalen met iDEAL',
];

export default function InfoBar() {
  return (
    <div className="info-bar">
      {/* Desktop — 3 items centred in a row */}
      <div className="info-bar-desktop">
        <div className="container">
          <div className="d-flex justify-content-center align-items-center gap-4">
            {items.map((item, i) => (
              <span key={item} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {i > 0 && <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>}
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile — seamless marquee ticker */}
      <div className="info-bar-ticker" aria-hidden="true">
        <div className="info-bar-track">
          {/* Duplicate for seamless loop */}
          {[...items, ...items].map((item, i) => (
            <span key={i} className="info-bar-item">
              <span className="info-bar-dot">·</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

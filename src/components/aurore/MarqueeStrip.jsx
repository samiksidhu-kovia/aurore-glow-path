export default function MarqueeStrip() {
  const items = [
    'Botox & Filler',
    'Laser Skin Resurfacing',
    'HydraFacial',
    'IV Therapy',
    'Body Contouring',
    'Chemical Peels',
    'Microneedling',
    'PRP Treatments',
  ];

  const doubled = [...items, ...items, ...items];

  return (
    <div style={{ backgroundColor: '#1C1916', padding: '13px 0', overflow: 'hidden' }}>
      <style>{`
        @keyframes aurore-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .aurore-marquee-track {
          display: flex;
          width: max-content;
          animation: aurore-marquee 36s linear infinite;
          align-items: center;
        }
      `}</style>
      <div className="aurore-marquee-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              fontFamily: "'Jost', sans-serif",
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.30em',
              textTransform: 'uppercase',
              color: 'rgba(250, 240, 218, 0.58)',
              whiteSpace: 'nowrap',
            }}
          >
            {item}
            <span style={{ color: '#C9A870', margin: '0 26px', fontSize: '5px', opacity: 0.7, verticalAlign: 'middle' }}>●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
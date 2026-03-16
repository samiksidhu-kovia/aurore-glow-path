import { AnimatedSection } from './AnimatedSection';

const reviews = [
  {
    text: '"Best Botox experience I\'ve had in Dallas. Natural results and no pressure upselling."',
    name: 'Amanda R.',
    treatment: 'Botox & Fillers',
  },
  {
    text: '"Professional staff and amazing laser results. My skin has never looked better after just two sessions."',
    name: 'Danielle M.',
    treatment: 'Laser Resurfacing',
  },
  {
    text: '"Clean clinic, knowledgeable practitioners, and honest recommendations. Exactly what I was looking for."',
    name: 'Jason T.',
    treatment: 'HydraFacial',
  },
];

function Stars() {
  return (
    <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#C9A870">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function TrustSection() {
  return (
    <section style={{
      backgroundColor: '#FAF7F2',
      padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
      borderBottom: '1px solid #EDE4D0',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Aggregate rating */}
        <AnimatedSection delay={0}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '52px',
          }}>
            <Stars />
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: 'clamp(28px, 3.5vw, 40px)',
              color: '#3D3530',
              letterSpacing: '0.02em',
            }}>4.9 on Google</div>
            <div style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '13px',
              color: '#A89E95',
              letterSpacing: '0.06em',
            }}>From 300+ verified patient reviews</div>
          </div>
        </AnimatedSection>

        {/* Review cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
        }}>
          {reviews.map((r, i) => (
            <AnimatedSection key={r.name} delay={0.08 + i * 0.1}>
              <div style={{
                padding: '34px 30px',
                backgroundColor: '#F4EFE6',
                borderRadius: '14px',
                border: '1px solid #EDE6DA',
                boxShadow: '0 2px 16px rgba(44,40,37,0.05)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}>
                <Stars />
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic',
                  fontWeight: 300,
                  fontSize: '18px',
                  lineHeight: 1.6,
                  color: '#3D3530',
                  margin: 0,
                }}>{r.text}</p>
                <div>
                  <div style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#3D3530',
                    marginBottom: '4px',
                  }}>{r.name}</div>
                  <div style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '11px',
                    fontWeight: 300,
                    color: '#8A9E7E',
                    letterSpacing: '0.04em',
                  }}>{r.treatment}</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
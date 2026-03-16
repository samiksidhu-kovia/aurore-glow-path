import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';

const benefits = [
  'Board-certified practitioners with 12+ years of clinical experience',
  'Medical-grade technology found only in clinical settings',
  'Same-day consultation responses and after-hours booking',
  'Complimentary 2-week follow-up with every treatment',
  'Discreet private treatment suites with no waiting room exposure',
];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function ResultsSection() {
  return (
    <section id="results" style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
    }}
    className="results-section"
    >
      <style>{`
        @media (max-width: 768px) {
          .results-section { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Left column */}
      <div style={{
        background: 'linear-gradient(135deg, #F4EFE6 0%, #EDE4D0 100%)',
        padding: 'clamp(60px, 8vw, 100px) clamp(32px, 5vw, 80px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        minHeight: '520px',
      }}>
        <AnimatedSection delay={0}>
          <div style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '9px',
            fontWeight: 400,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: '#C9A870',
            marginBottom: '28px',
            alignSelf: 'flex-start',
          }}>
            Before / After
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div style={{
            width: '100%',
            maxWidth: '340px',
            aspectRatio: '3/4',
            borderRadius: '12px',
            background: 'rgba(201,168,112,0.12)',
            border: '1px solid rgba(201,168,112,0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: '18px',
              color: 'rgba(201,168,112,0.55)',
              letterSpacing: '0.08em',
            }}>Photo Placeholder</span>
          </div>
        </AnimatedSection>
      </div>

      {/* Right column */}
      <div style={{
        backgroundColor: '#1C1916',
        padding: 'clamp(60px, 8vw, 100px) clamp(32px, 5vw, 80px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}>
        <AnimatedSection delay={0.05}>
          <div style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#C9A870',
            marginBottom: '22px',
          }}>
            Why Clients Choose Us
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(30px, 3.5vw, 46px)',
            lineHeight: 1.15,
            color: '#FAF7F2',
            margin: '0 0 40px 0',
          }}>
            Results That <em style={{ color: '#C9A870', fontStyle: 'italic' }}>Speak</em><br />
            For Themselves
          </h2>
        </AnimatedSection>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '44px' }}>
          {benefits.map((b, i) => (
            <AnimatedSection key={i} delay={0.2 + i * 0.08}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#8A9E7E',
                  flexShrink: 0,
                  marginTop: '6px',
                }} />
                <p style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 300,
                  fontSize: '14px',
                  lineHeight: 1.7,
                  color: 'rgba(250, 240, 218, 0.75)',
                  margin: 0,
                }}>{b}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.6}>
          <BookCTAButton onClick={() => scrollTo('contact')} />
        </AnimatedSection>
      </div>
    </section>
  );
}

function BookCTAButton({ onClick }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        alignSelf: 'flex-start',
        fontFamily: "'Jost', sans-serif",
        fontSize: '11px',
        fontWeight: 400,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: '#FAF7F2',
        background: h ? '#637A58' : '#8A9E7E',
        border: 'none',
        borderRadius: '100px',
        padding: '14px 30px',
        cursor: 'pointer',
        transition: 'background 0.2s ease',
      }}
    >
      Book Your Consultation
    </button>
  );
}
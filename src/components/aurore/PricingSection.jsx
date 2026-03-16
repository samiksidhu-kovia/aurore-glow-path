import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';

const prices = [
  { name: 'Botox', price: 'Starting at $13 / unit', note: 'Average 20–40 units per area' },
  { name: 'Dermal Fillers', price: 'Starting at $650 / syringe', note: 'Juvederm & Restylane available' },
  { name: 'HydraFacial', price: 'Starting at $175', note: 'Deluxe and Platinum options available' },
  { name: 'Chemical Peel', price: 'Starting at $150', note: 'Light, medium, and deep options' },
  { name: 'Laser Resurfacing', price: 'Consultation required', note: 'Pricing varies by treatment area' },
  { name: 'Body Contouring', price: 'Starting at $750 / session', note: 'Package pricing available' },
];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function PricingSection() {
  return (
    <section id="pricing" style={{
      backgroundColor: '#FAF7F2',
      padding: 'clamp(80px, 10vw, 130px) clamp(24px, 5vw, 80px)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '64px',
          alignItems: 'start',
        }}>
          {/* Left col */}
          <div>
            <AnimatedSection delay={0}>
              <div style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '10px',
                fontWeight: 400,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#8A9E7E',
                marginBottom: '16px',
              }}>
                Transparent Pricing
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: 'clamp(34px, 4.5vw, 54px)',
                color: '#3D3530',
                lineHeight: 1.12,
                margin: '0 0 22px 0',
              }}>
                Popular Treatment<br />
                <em style={{ color: '#637A58', fontStyle: 'italic' }}>Starting Prices</em>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.18}>
              <p style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: '14px',
                lineHeight: 1.8,
                color: '#7A6E65',
                marginBottom: '32px',
                maxWidth: '380px',
              }}>
                We believe in complete pricing transparency. All final costs are confirmed at your free consultation — no surprises.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.24}>
              <ViewPricingButton onClick={() => scrollTo('contact')} />
            </AnimatedSection>
          </div>

          {/* Right col — price list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {prices.map((item, i) => (
              <AnimatedSection key={item.name} delay={0.06 + i * 0.07}>
                <PriceRow item={item} last={i === prices.length - 1} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PriceRow({ item, last }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '18px 0',
        borderBottom: '1px solid #EDE4D0',
        gap: '20px',
        transition: 'padding-left 0.2s ease',
        paddingLeft: h ? '6px' : '0',
      }}
    >
      <div>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: '23px',
          color: '#3D3530',
          marginBottom: '3px',
        }}>{item.name}</div>
        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: '11.5px',
          color: '#A89E95',
        }}>{item.note}</div>
      </div>
      <div style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '13px',
        fontWeight: 400,
        color: '#8A9E7E',
        letterSpacing: '0.04em',
        textAlign: 'right',
        flexShrink: 0,
        minWidth: '160px',
      }}>{item.price}</div>
    </div>
  );
}

function ViewPricingButton({ onClick }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '11px',
        fontWeight: 400,
        letterSpacing: '0.13em',
        textTransform: 'uppercase',
        color: h ? '#FAF7F2' : '#3D3530',
        background: h ? '#2C2825' : 'transparent',
        border: '1px solid #3D3530',
        borderRadius: '100px',
        padding: '13px 28px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
    >
      View Full Treatment Pricing
    </button>
  );
}
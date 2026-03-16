import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        backgroundImage: 'url(https://media.base44.com/images/public/69b74add76f67b693b4415e9/f5160d754_SeliFacialWebsitePic.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '90px',
      }}
    >
      {/* Soft light gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(250,247,242,0.77) 0%, rgba(250,247,242,0.65) 50%, rgba(250,247,242,0.83) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 24px',
        maxWidth: '900px',
        width: '100%',
        position: 'relative',
      }}>

        {/* Eyebrow with lines */}
        <AnimatedSection delay={0}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '52px' }}>
            <div style={{ width: '48px', height: '1px', background: '#8A9E7E' }} />
            <span style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#8A9E7E',
            }}>
              Advanced Medical Aesthetics
            </span>
            <div style={{ width: '48px', height: '1px', background: '#8A9E7E' }} />
          </div>
        </AnimatedSection>

        {/* Headline — editorial stacked layout */}
        <AnimatedSection delay={0.1}>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            lineHeight: 1.05,
            margin: '0 0 32px 0',
            color: '#2C2825',
            fontSize: 'clamp(48px, 7.5vw, 100px)',
            letterSpacing: '-0.01em',
          }}>
            Elevated Skin<br />
            Treatments<br />
            for Naturally<br />
            <em style={{ color: '#7A8C72', fontStyle: 'italic' }}>Radiant Results</em>
          </h1>
        </AnimatedSection>

        {/* Subheadline */}
        <AnimatedSection delay={0.2}>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(14px, 1.4vw, 16px)',
            color: '#7A6E65',
            maxWidth: '460px',
            lineHeight: 1.85,
            margin: '0 0 48px 0',
          }}>
            Medical aesthetics in Dallas specializing in Botox, fillers, and advanced skin treatments.
          </p>
        </AnimatedSection>

        {/* Buttons */}
        <AnimatedSection delay={0.3}>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', paddingBottom: '48px' }}>
            <PrimaryButton onClick={() => scrollTo('contact')}>Book Consultation</PrimaryButton>
            <GhostButton onClick={() => scrollTo('results')}>View Before &amp; After</GhostButton>
          </div>
        </AnimatedSection>
      </div>

      {/* Stats bar */}
      <AnimatedSection delay={0.42} style={{ width: '100%', position: 'relative' }}>
        <div style={{
          borderTop: '1px solid rgba(201,185,168,0.45)',
          padding: 'clamp(28px, 3vw, 44px) 24px',
          display: 'flex',
          justifyContent: 'center',
          gap: 'clamp(32px, 8vw, 110px)',
          flexWrap: 'wrap',
          background: 'rgba(250,247,242,0.55)',
          backdropFilter: 'blur(4.8px)',
        }}>
          {[
            { num: '2,400+', label: 'Clients Treated' },
            { num: '98%', label: 'Satisfaction Rate' },
            { num: '12 Yrs', label: 'Clinical Experience' },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: 'clamp(32px, 4vw, 50px)',
                color: '#2C2825',
                lineHeight: 1,
                marginBottom: '8px',
              }}>{num}</div>
              <div style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '9px',
                fontWeight: 400,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#A89E95',
              }}>{label}</div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}

function PrimaryButton({ children, onClick }) {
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
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: '#FAF7F2',
        background: h ? '#3D3530' : '#2C2825',
        border: 'none',
        borderRadius: '100px',
        padding: '15px 36px',
        cursor: 'pointer',
        transition: 'background 0.2s ease',
      }}
    >{children}</button>
  );
}

function GhostButton({ children, onClick }) {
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
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: h ? '#7A8C72' : '#7A6E65',
        background: '#FAF7F2',
        border: `1px solid ${h ? '#7A8C72' : '#D4C9BC'}`,
        borderRadius: '100px',
        padding: '15px 36px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
    >{children}</button>
  );
}
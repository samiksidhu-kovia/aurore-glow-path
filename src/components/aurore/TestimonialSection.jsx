import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';

const testimonials = [
  {
    quote: "I've tried three other medspas in the city. AURORE is the only one where the results matched the consultation. My skin has genuinely transformed.",
    name: 'Jessica M.',
    detail: 'Client since 2023 · Laser Resurfacing & HydraFacial',
  },
  {
    quote: "The level of care and attention I received at AURORE was unlike anything I've experienced. Every detail of my treatment plan felt deeply personal.",
    name: 'Claire D.',
    detail: 'Client since 2022 · Neurotoxin & Filler',
  },
  {
    quote: "Best Botox experience I've had in Dallas.",
    name: 'Morgan H.',
    detail: 'Client since 2024 · Neurotoxin Treatment',
  },
];

export default function TestimonialSection() {
  const [active, setActive] = useState(0);

  return (
    <section style={{
      backgroundColor: '#FAF7F2',
      padding: 'clamp(80px, 10vw, 150px) 24px',
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
        <AnimatedSection delay={0}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(72px, 9vw, 110px)',
            color: 'rgba(138, 158, 126, 0.28)',
            lineHeight: 0.7,
            marginBottom: '20px',
            userSelect: 'none',
          }}>"</div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <blockquote style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 'clamp(22px, 2.8vw, 32px)',
            lineHeight: 1.55,
            color: '#3D3530',
            margin: '0 0 40px 0',
          }}>
            {testimonials[active].quote}
          </blockquote>
        </AnimatedSection>

        <AnimatedSection delay={0.18}>
          <div style={{ marginBottom: '40px' }}>
            <div style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#3D3530',
              marginBottom: '8px',
            }}>
              {testimonials[active].name}
            </div>
            <div style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '12px',
              color: '#A89E95',
              letterSpacing: '0.04em',
            }}>
              {testimonials[active].detail}
            </div>
          </div>
        </AnimatedSection>

        {/* Dot indicators */}
        <AnimatedSection delay={0.24}>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: i === active ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '100px',
                  background: i === active ? '#8A9E7E' : '#E0D5C8',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  padding: 0,
                }}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
import { AnimatedSection } from './AnimatedSection';

export default function PhilosophySection() {
  return (
    <section style={{
      backgroundColor: '#FAF7F2',
      padding: 'clamp(80px, 10vw, 140px) 24px',
    }}>
      <div style={{ maxWidth: '560px', margin: '0 auto', textAlign: 'center' }}>
        <AnimatedSection delay={0}>
          <div style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#8A9E7E',
            marginBottom: '28px',
          }}>
            Our Philosophy
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(36px, 5vw, 58px)',
            lineHeight: 1.12,
            color: '#3D3530',
            margin: '0 0 32px 0',
          }}>
            Beauty Rooted in<br />
            <em style={{ color: '#637A58', fontStyle: 'italic' }}>Science & Precision</em>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(14px, 1.4vw, 16px)',
            lineHeight: 1.85,
            color: '#7A6E65',
          }}>
            At AURORE, every treatment begins with a clinical assessment — because lasting beauty is never guesswork. We combine board-certified medical expertise with the most advanced aesthetic technologies available, tailored precisely to your skin's biology and your personal goals.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
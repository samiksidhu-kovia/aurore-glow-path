import { AnimatedSection } from './AnimatedSection';

const steps = [
  {
    num: '01',
    name: 'Consultation',
    desc: 'Your journey begins with a comprehensive one-on-one skin assessment and conversation about your goals with one of our board-certified clinicians.',
  },
  {
    num: '02',
    name: 'Personalized Plan',
    desc: "We craft a bespoke treatment protocol designed specifically around your anatomy, lifestyle, and desired outcomes — nothing generic.",
  },
  {
    num: '03',
    name: 'Ongoing Results',
    desc: 'With dedicated follow-up appointments and real-time adjustments, we ensure your results continue to evolve beautifully over time.',
  },
];

export default function ProcessSection() {
  return (
    <section id="process" style={{
      backgroundColor: '#FAF7F2',
      padding: 'clamp(80px, 10vw, 140px) clamp(20px, 6vw, 80px)',
    }}>
      <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
        <AnimatedSection delay={0}>
          <div style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#8A9E7E',
            textAlign: 'center',
            marginBottom: '18px',
          }}>
            How It Works
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(36px, 5vw, 60px)',
            textAlign: 'center',
            color: '#3D3530',
            margin: '0 0 72px 0',
            lineHeight: 1.12,
          }}>
            Your Journey to Radiance.
          </h2>
        </AnimatedSection>

        {/* Steps row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '64px',
          position: 'relative',
        }}>
          {/* Connector line */}
          <div
            className="hidden md:block"
            style={{
              position: 'absolute',
              top: '24px',
              left: 'calc(16.66% + 28px)',
              right: 'calc(16.66% + 28px)',
              height: '1px',
              background: 'linear-gradient(to right, transparent, #D4C9BC 20%, #D4C9BC 80%, transparent)',
              zIndex: 0,
            }}
          />
          {steps.map((step, i) => (
            <AnimatedSection key={step.num} delay={0.08 + i * 0.12}>
              <ProcessStep step={step} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step }) {
  return (
    <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        border: '1px solid #B8CAAD',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 24px',
        background: '#FAF7F2',
      }}>
        <span style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: '22px',
          color: '#637A58',
        }}>{step.num}</span>
      </div>
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 300,
        fontSize: '26px',
        color: '#3D3530',
        marginBottom: '14px',
      }}>{step.name}</div>
      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontWeight: 300,
        fontSize: '13.5px',
        lineHeight: 1.78,
        color: '#7A6E65',
        maxWidth: '280px',
        margin: '0 auto',
      }}>{step.desc}</p>
    </div>
  );
}
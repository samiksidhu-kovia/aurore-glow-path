import { useState } from 'react';
import { Syringe, Zap, Droplets, Activity, FlaskConical, Layers } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

const treatments = [
  {
    icon: Syringe,
    name: 'Botox & Fillers',
    desc: 'Precise placement of botulinum toxin and hyaluronic acid fillers for natural wrinkle reduction and facial contouring.',
    tag: 'Most Popular',
    time: '30 minutes',
    downtime: 'Minimal',
    bestFor: 'Wrinkle reduction and facial contouring',
  },
  {
    icon: Droplets,
    name: 'HydraFacial',
    desc: 'A multi-step vortex treatment that cleanses, extracts, and infuses the skin with clinically active serums.',
    tag: 'Zero Downtime',
    time: '45 minutes',
    downtime: 'None',
    bestFor: 'Hydration, texture, and dull skin',
  },
  {
    icon: Zap,
    name: 'Laser Resurfacing',
    desc: 'Fractional laser technology that stimulates collagen production and dramatically improves skin tone and texture.',
    tag: 'High Performance',
    time: '60–90 minutes',
    downtime: '3–5 days',
    bestFor: 'Fine lines, sun damage, and uneven tone',
  },
  {
    icon: Activity,
    name: 'Body Contouring',
    desc: 'Non-invasive electromagnetic and radiofrequency treatments to sculpt and tone targeted areas without surgery.',
    tag: 'Non-Surgical',
    time: '30–45 minutes',
    downtime: 'None',
    bestFor: 'Fat reduction and muscle toning',
  },
  {
    icon: FlaskConical,
    name: 'IV Wellness Therapy',
    desc: 'Bespoke intravenous vitamin and mineral infusions optimized for hydration, energy, immunity, and skin health.',
    tag: 'Wellness',
    time: '45–60 minutes',
    downtime: 'None',
    bestFor: 'Energy, immunity, and skin radiance',
  },
  {
    icon: Layers,
    name: 'Chemical Peels',
    desc: 'Medical-grade exfoliating treatments targeting pigmentation, acne scarring, texture irregularities, and fine lines.',
    tag: 'Medical Grade',
    time: '30–45 minutes',
    downtime: '2–7 days',
    bestFor: 'Pigmentation, acne, and dull skin',
  },
];

export default function TreatmentsSection() {
  return (
    <section id="treatments" style={{
      backgroundColor: '#F4EFE6',
      padding: 'clamp(80px, 10vw, 130px) 0',
      overflow: 'hidden',
    }}>
      <div style={{ padding: '0 clamp(20px, 5vw, 80px)', marginBottom: '44px' }}>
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
            What We Offer
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(34px, 4.5vw, 54px)',
            textAlign: 'center',
            color: '#3D3530',
            margin: '0 0 14px 0',
            lineHeight: 1.12,
          }}>
            Our Treatment Menu
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.18}>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: '12px',
            letterSpacing: '0.08em',
            color: '#A89E95',
            textAlign: 'center',
          }}>
            Scroll to explore →
          </p>
        </AnimatedSection>
      </div>

      <div style={{
        display: 'flex',
        gap: '26px',
        overflowX: 'auto',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        padding: '8px clamp(20px, 5vw, 80px) 24px',
      }}>
        {treatments.map((t, i) => (
          <AnimatedSection key={t.name} delay={0.08 * i}>
            <TreatmentCard treatment={t} featured={i === 0} />
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

function TreatmentCard({ treatment, featured }) {
  const [hovered, setHovered] = useState(false);
  const Icon = treatment.icon;
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        minWidth: featured ? '290px' : '260px',
        width: featured ? '290px' : '260px',
        padding: featured ? '32px 28px 28px' : '28px 24px 24px',
        backgroundColor: featured ? '#EDF2E8' : '#FAF7F2',
        border: featured ? '1px solid #C8DAC0' : '1px solid #E0D5C8',
        borderRadius: '14px',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'default',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 32px rgba(44,40,37,0.09)' : '0 2px 8px rgba(44,40,37,0.04)',
        borderTop: hovered ? '2px solid #8A9E7E' : '2px solid transparent',
      }}
    >
      {featured && (
        <div style={{
          display: 'inline-flex',
          alignSelf: 'flex-start',
          padding: '4px 12px',
          borderRadius: '100px',
          background: 'rgba(99,122,88,0.15)',
          fontFamily: "'Jost', sans-serif",
          fontSize: '9px',
          fontWeight: 500,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: '#637A58',
          marginBottom: '16px',
        }}>Most Popular</div>
      )}
      <div style={{
        width: '50px', height: '50px', borderRadius: '50%',
        backgroundColor: featured ? 'rgba(138,158,126,0.15)' : '#F4EFE6', display: 'flex',
        alignItems: 'center', justifyContent: 'center', marginBottom: '18px',
      }}>
        <Icon size={22} color="#8A9E7E" strokeWidth={1.4} />
      </div>

      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 300, fontSize: '22px',
        color: '#3D3530', lineHeight: 1.2, marginBottom: '10px',
      }}>{treatment.name}</div>

      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontWeight: 300, fontSize: '13px',
        lineHeight: 1.7, color: '#7A6E65',
        flex: 1, marginBottom: '20px',
      }}>{treatment.desc}</p>

      {/* Clinical details */}
      <div style={{
        borderTop: '1px solid #EDE4D0',
        paddingTop: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '7px',
        marginBottom: '18px',
      }}>
        {[
          ['Treatment time', treatment.time],
          ['Downtime', treatment.downtime],
          ['Best for', treatment.bestFor],
        ].map(([label, val]) => (
          <div key={label} style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
            <span style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '10px', fontWeight: 400,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              color: '#A89E95', minWidth: '92px', paddingTop: '1px',
            }}>{label}</span>
            <span style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '12px', fontWeight: 300,
              color: '#5A4F49', lineHeight: 1.5,
            }}>{val}</span>
          </div>
        ))}
      </div>

      {!featured && (
        <div style={{
          display: 'inline-flex', alignSelf: 'flex-start',
          padding: '5px 13px', borderRadius: '100px',
          background: 'rgba(138, 158, 126, 0.12)',
          fontFamily: "'Jost', sans-serif",
          fontSize: '9px', fontWeight: 400,
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: '#637A58',
        }}>
          {treatment.tag}
        </div>
      )}
    </div>
  );
}
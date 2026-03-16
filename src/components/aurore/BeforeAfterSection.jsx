import { AnimatedSection } from './AnimatedSection';

const cases = [
  {
    treatment: 'Botox',
    desc: 'Forehead & glabellar lines',
    result: 'Significantly reduced lines. Natural expression preserved.',
    beforeImg: 'https://media.base44.com/images/public/69b74add76f67b693b4415e9/19d395d5b_Screenshot2026-03-16at100649AM.png',
    afterImg: 'https://media.base44.com/images/public/69b74add76f67b693b4415e9/ca3119292_image.png',
  },
  {
    treatment: 'Laser Resurfacing',
    desc: 'Sun damage & uneven skin tone',
    result: 'Dramatically improved texture and tone after 2 sessions.',
    beforeImg: 'https://media.base44.com/images/public/69b74add76f67b693b4415e9/ab873c353_image.png',
    afterImg: 'https://media.base44.com/images/public/69b74add76f67b693b4415e9/d595a3411_image.png',
  },
  {
    treatment: 'Chemical Peel',
    desc: 'Active acne & post-inflammatory scarring',
    result: 'Clear skin and reduced scarring after a 3-month protocol.',
    beforeImg: 'https://media.base44.com/images/public/69b74add76f67b693b4415e9/83509dc18_image.png',
    afterImg: 'https://media.base44.com/images/public/69b74add76f67b693b4415e9/4872dc175_image.png',
  },
];

export default function BeforeAfterSection() {
  return (
    <section id="results" style={{
      backgroundColor: '#1C1916',
      padding: 'clamp(80px, 10vw, 130px) clamp(24px, 5vw, 80px)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <AnimatedSection delay={0}>
          <div style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#C9A870',
            marginBottom: '16px',
          }}>
            Real Results
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(34px, 4.5vw, 54px)',
            color: '#FAF7F2',
            lineHeight: 1.12,
            margin: '0 0 14px 0',
          }}>
            Before &amp; After Results
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.16}>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: '13px',
            color: 'rgba(250,240,218,0.5)',
            marginBottom: '56px',
            letterSpacing: '0.04em',
          }}>
            Individual results may vary. Photos represent typical treatment outcomes.
          </p>
        </AnimatedSection>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
        }}>
          {cases.map((c, i) => (
            <AnimatedSection key={c.treatment} delay={0.1 + i * 0.1}>
              <CaseCard c={c} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseCard({ c }) {
  return (
    <div style={{
      borderRadius: '16px',
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.07)',
    }}>
      {/* Before / After image panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '220px', position: 'relative' }}>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src={c.beforeImg}
            alt={`Before ${c.treatment}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: c.beforePosition || 'center 20%', filter: 'saturate(0.85) brightness(0.92)' }}
          />
          <div style={{
            position: 'absolute', bottom: '10px', left: '10px',
            fontFamily: "'Jost', sans-serif",
            fontSize: '9px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#FAF7F2',
            background: 'rgba(28,25,22,0.62)',
            padding: '4px 10px',
            borderRadius: '100px',
            backdropFilter: 'blur(4px)',
          }}>Before</div>
        </div>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src={c.afterImg}
            alt={`After ${c.treatment}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: c.afterPosition || 'center 20%', filter: 'saturate(1.05) brightness(1.02)' }}
          />
          <div style={{
            position: 'absolute', bottom: '10px', right: '10px',
            fontFamily: "'Jost', sans-serif",
            fontSize: '9px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#FAF7F2',
            background: 'rgba(138,158,126,0.72)',
            padding: '4px 10px',
            borderRadius: '100px',
            backdropFilter: 'blur(4px)',
          }}>After</div>
        </div>
        {/* Center divider */}
        <div style={{
          position: 'absolute', top: 0, bottom: 0, left: '50%',
          width: '1px',
          background: 'rgba(255,255,255,0.25)',
          transform: 'translateX(-50%)',
        }} />
      </div>

      {/* Info */}
      <div style={{
        backgroundColor: '#282420',
        padding: '20px 22px',
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: '20px',
          color: '#FAF7F2',
          marginBottom: '5px',
        }}>{c.treatment}</div>
        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '11px',
          fontWeight: 300,
          color: 'rgba(250,240,218,0.45)',
          marginBottom: '10px',
        }}>{c.desc}</div>
        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '12.5px',
          fontWeight: 300,
          lineHeight: 1.65,
          color: 'rgba(250,240,218,0.72)',
        }}>{c.result}</div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email) setSubmitted(true);
  };

  return (
    <section id="contact" style={{
      background: 'linear-gradient(160deg, #EDE8DF 0%, #F4EFE6 40%, #EAF0E5 100%)',
      padding: 'clamp(80px, 10vw, 140px) 24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background blob */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(138,158,126,0.07) 0%, transparent 68%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <AnimatedSection delay={0}>
          <div style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#8A9E7E',
            marginBottom: '20px',
          }}>
            Ready to Begin?
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(38px, 5vw, 62px)',
            lineHeight: 1.12,
            color: '#3D3530',
            margin: '0 0 24px 0',
          }}>
            Begin Your Personalized<br />
            <em style={{ color: '#637A58', fontStyle: 'italic' }}>Treatment Plan</em>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.18}>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: '15px',
            lineHeight: 1.8,
            color: '#7A6E65',
            marginBottom: '44px',
          }}>
            Begin with a complimentary consultation — no obligation, no rush. We'll assess your skin, understand your goals, and craft a plan that's entirely your own.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.26}>
          {submitted ? (
            <div style={{
              padding: '28px 36px',
              borderRadius: '14px',
              border: '1px solid rgba(138,158,126,0.3)',
              background: 'rgba(138,158,126,0.07)',
            }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: '26px',
                color: '#3D3530',
                marginBottom: '10px',
              }}>Thank you, {form.name}.</div>
              <p style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: '14px',
                color: '#7A6E65',
              }}>
                We'll be in touch within 2 hours to confirm your consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                justifyContent: 'center',
                marginBottom: '18px',
              }}>
                <input
                  type="text"
                  placeholder="First Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = '#8A9E7E')}
                  onBlur={(e) => (e.target.style.borderColor = '#E0D5C8')}
                  required
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = '#8A9E7E')}
                  onBlur={(e) => (e.target.style.borderColor = '#E0D5C8')}
                  required
                />
                <SubmitButton />
              </div>
            </form>
          )}
        </AnimatedSection>

        {!submitted && (
          <AnimatedSection delay={0.34}>
            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '11.5px',
              letterSpacing: '0.04em',
              color: '#A89E95',
            }}>
              No commitment required · Confidential · Responds within 2 hours
            </p>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}

const inputStyle = {
  fontFamily: "'Jost', sans-serif",
  fontWeight: 300,
  fontSize: '13px',
  color: '#3D3530',
  background: '#FAF7F2',
  border: '1px solid #E0D5C8',
  borderRadius: '100px',
  padding: '13px 22px',
  outline: 'none',
  transition: 'border-color 0.2s ease',
  minWidth: '175px',
  flex: '1',
};

function SubmitButton() {
  const [h, setH] = useState(false);
  return (
    <button
      type="submit"
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '11px',
        fontWeight: 400,
        letterSpacing: '0.13em',
        textTransform: 'uppercase',
        color: '#FAF7F2',
        background: h ? '#3D3530' : '#2C2825',
        border: 'none',
        borderRadius: '100px',
        padding: '16px 36px',
        cursor: 'pointer',
        transition: 'background 0.2s ease',
        flexShrink: 0,
      }}
    >
      Request Consultation
    </button>
  );
}
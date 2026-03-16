import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

const faqs = [
  {
    q: 'Does Botox look natural?',
    a: 'When administered by an experienced, board-certified practitioner, Botox results look completely natural. Our providers use conservative dosing and precise placement to soften lines while preserving your natural expression and movement.',
  },
  {
    q: 'How long do dermal fillers last?',
    a: 'Most hyaluronic acid fillers last 9–18 months depending on the product used and the treatment area. Lip fillers typically last 6–12 months, while cheek and jawline fillers can last 12–24 months. Results vary by individual.',
  },
  {
    q: 'Is laser resurfacing painful?',
    a: 'We apply a topical numbing cream 30–45 minutes before treatment to maximize comfort. Most patients describe the sensation as a warm snapping feeling. Post-treatment discomfort is typically mild and managed with over-the-counter pain relievers.',
  },
  {
    q: 'How long is the recovery time after laser treatment?',
    a: 'Recovery depends on the depth of treatment. Light peels have little to no downtime. Fractional laser resurfacing typically involves 3–5 days of redness and peeling. We provide detailed aftercare instructions and a complimentary follow-up at 2 weeks.',
  },
  {
    q: 'How soon will I see results from Botox?',
    a: 'Botox results typically begin to appear within 3–5 days, with full effect visible at 10–14 days. We recommend scheduling a complimentary 2-week follow-up to assess results and make any minor adjustments at no additional cost.',
  },
  {
    q: 'Do you offer free consultations?',
    a: 'Yes — your initial consultation at AURORE is completely complimentary. We\'ll assess your skin, discuss your goals, and build a personalized treatment plan together before any commitment is required.',
  },
];

export default function FAQSection() {
  return (
    <section style={{
      backgroundColor: '#F4EFE6',
      padding: 'clamp(80px, 10vw, 130px) clamp(24px, 5vw, 80px)',
    }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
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
            Common Questions
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(34px, 4.5vw, 54px)',
            color: '#3D3530',
            lineHeight: 1.12,
            margin: '0 0 52px 0',
          }}>
            Frequently Asked Questions
          </h2>
        </AnimatedSection>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {faqs.map((faq, i) => (
            <AnimatedSection key={faq.q} delay={0.06 + i * 0.06}>
              <FAQItem faq={faq} last={i === faqs.length - 1} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ faq, last }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: last ? 'none' : '1px solid #DDD4C6' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '28px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '20px',
        }}
      >
        <span style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: 'clamp(20px, 2.2vw, 25px)',
          color: '#3D3530',
          lineHeight: 1.3,
        }}>{faq.q}</span>
        <div style={{
          width: '28px', height: '28px', borderRadius: '50%',
          border: '1px solid #D4C9BC',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.3s ease',
          background: open ? '#8A9E7E' : 'transparent',
          borderColor: open ? '#8A9E7E' : '#D4C9BC',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
        }}>
          <Plus size={12} color={open ? '#FAF7F2' : '#7A6E65'} strokeWidth={2} />
        </div>
      </button>
      <div style={{
        overflow: 'hidden',
        maxHeight: open ? '300px' : '0',
        transition: 'max-height 0.35s ease, opacity 0.3s ease',
        opacity: open ? 1 : 0,
      }}>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: '14px',
          lineHeight: 1.8,
          color: '#7A6E65',
          paddingBottom: '22px',
          margin: 0,
        }}>{faq.a}</p>
      </div>
    </div>
  );
}
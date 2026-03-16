import { useState } from 'react';

const footerLinks = {
  Treatments: ['Neurotoxin & Filler', 'Laser Resurfacing', 'HydraFacial', 'Body Contouring', 'IV Therapy', 'Chemical Peels'],
  'Visit Us': ['Book a Consultation', 'Our Location', 'Hours & Availability', 'Patient Portal', 'Aftercare Resources'],
  Company: ['About AURORE', 'Our Practitioners', 'Press & Features', 'Careers', 'Privacy Policy'],
};

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1C1916', color: '#FAF7F2' }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: 'clamp(60px, 7vw, 90px) clamp(24px, 5vw, 60px) 0',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '40px',
          paddingBottom: '52px',
        }}>
          {/* Brand column */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: '28px',
              letterSpacing: '0.2em',
              color: '#FAF7F2',
              marginBottom: '12px',
            }}>
              AURORE
            </div>
            <div style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '12px',
              color: '#A89E95',
              letterSpacing: '0.04em',
            }}>
              Aesthetics & Wellness · Dallas, TX
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <div style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '10px',
                fontWeight: 400,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#C9A870',
                marginBottom: '20px',
              }}>
                {heading}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px' }}>
                {links.map((link) => (
                  <FooterLink key={link} label={link} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          padding: '22px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <span style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: '11px',
            color: '#7A6E65',
          }}>
            © 2026 AURORE Aesthetics & Wellness. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy Policy', 'Terms of Service'].map((l) => (
              <FooterLink key={l} label={l} small />
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label, small }) {
  const [h, setH] = useState(false);
  return (
    <li>
      <a
        href="#"
        onMouseEnter={() => setH(true)}
        onMouseLeave={() => setH(false)}
        onClick={(e) => e.preventDefault()}
        style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: small ? '11px' : '13px',
          color: h ? '#FAF7F2' : 'rgba(250, 247, 242, 0.52)',
          textDecoration: 'none',
          transition: 'color 0.2s ease',
        }}
      >
        {label}
      </a>
    </li>
  );
}
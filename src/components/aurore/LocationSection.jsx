import { MapPin, Clock, Phone } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

const neighborhoods = ['Uptown', 'Highland Park', 'University Park', 'Preston Hollow', 'Lakewood', 'Oak Lawn'];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function LocationSection() {
  return (
    <section id="location" style={{
      backgroundColor: '#FAF7F2',
      padding: 'clamp(80px, 10vw, 130px) clamp(24px, 5vw, 80px)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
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
                Visit Us
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: 'clamp(34px, 4.5vw, 54px)',
                color: '#3D3530',
                lineHeight: 1.12,
                margin: '0 0 36px 0',
              }}>
                Our Dallas Clinic
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.18}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', marginBottom: '36px' }}>
                <InfoRow icon={MapPin} label="Address">
                  1234 McKinney Avenue, Suite 400<br />Dallas, TX 75201
                </InfoRow>
                <InfoRow icon={Clock} label="Hours">
                  Mon–Fri: 9am – 6pm<br />Saturday: 9am – 4pm · Sunday: Closed
                </InfoRow>
                <InfoRow icon={Phone} label="Contact">
                  (214) 555-0192<br />hello@auroredallas.com
                </InfoRow>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.26}>
              <div style={{ marginBottom: '32px' }}>
                <div style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '10px',
                  fontWeight: 400,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#A89E95',
                  marginBottom: '14px',
                }}>Serving patients across</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {neighborhoods.map(n => (
                    <span key={n} style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '11.5px',
                      fontWeight: 300,
                      color: '#7A6E65',
                      padding: '5px 14px',
                      borderRadius: '100px',
                      border: '1px solid #E0D5C8',
                      background: '#F4EFE6',
                    }}>{n}</span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right col — map placeholder */}
          <AnimatedSection delay={0.22}>
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid #E0D5C8',
              aspectRatio: '4/3',
              position: 'relative',
            }}>
              <iframe
                title="AURORE Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3355.5!2d-96.8082!3d32.7867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e998c5555555d%3A0x1234567890abcdef!2s1234%20McKinney%20Ave%2C%20Dallas%2C%20TX%2075201!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '50%',
        backgroundColor: '#F4EFE6',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, marginTop: '2px',
      }}>
        <Icon size={15} color="#8A9E7E" strokeWidth={1.6} />
      </div>
      <div>
        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '9.5px', fontWeight: 400,
          letterSpacing: '0.16em', textTransform: 'uppercase',
          color: '#A89E95', marginBottom: '4px',
        }}>{label}</div>
        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '14px', fontWeight: 300,
          lineHeight: 1.7, color: '#3D3530',
        }}>{children}</div>
      </div>
    </div>
  );
}
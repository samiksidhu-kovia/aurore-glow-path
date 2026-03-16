import { AnimatedSection } from './AnimatedSection';

const team = [
  {
    name: 'Dr. Maya Patel',
    title: 'Board Certified Dermatologist',
    school: 'Northwestern University Feinberg School of Medicine',
    bio: '15+ years of experience in aesthetic dermatology and injectables. Dr. Patel is known for her precise technique and commitment to natural-looking outcomes. She leads all laser and advanced skin resurfacing treatments at AURORE.',
    initials: 'MP',
    photo: 'https://media.base44.com/images/public/69b74add76f67b693b4415e9/2a2ea7996_image.png',
    accent: '#8A9E7E',
  },
  {
    name: 'Dr. Jordan Lee',
    title: 'Aesthetic Medicine Specialist',
    school: 'University of Texas Southwestern Medical Center',
    bio: '10+ years of specialized experience in neurotoxins, dermal fillers, and facial anatomy. Dr. Lee takes a highly individualized approach to every treatment plan, focusing on facial harmony and proportion.',
    initials: 'JL',
    photo: 'https://media.base44.com/images/public/69b74add76f67b693b4415e9/75359c5bf_image-Photoroom1.png',
    accent: '#C9A870',
  },
];

export default function TeamSection() {
  return (
    <section id="team" style={{
      backgroundColor: '#F4EFE6',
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
            color: '#8A9E7E',
            marginBottom: '16px',
          }}>
            Our Practitioners
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: 'clamp(34px, 4.5vw, 54px)',
            color: '#3D3530',
            lineHeight: 1.12,
            margin: '0 0 64px 0',
            maxWidth: '520px',
          }}>
            Meet Your Providers
          </h2>
        </AnimatedSection>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '28px',
        }}>
          {team.map((member, i) => (
            <AnimatedSection key={member.name} delay={0.1 + i * 0.14}>
              <TeamCard member={member} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamCard({ member }) {
  return (
    <div style={{
      backgroundColor: '#FAF7F2',
      borderRadius: '16px',
      border: '1px solid #E8DFD0',
      overflow: 'hidden',
      boxShadow: '0 4px 24px rgba(44,40,37,0.07)',
    }}>
      {/* Photo area */}
      <div style={{
        height: '380px',
        background: `linear-gradient(135deg, ${member.accent}22 0%, ${member.accent}11 100%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
            }}
          />
        ) : (
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            border: `2px solid ${member.accent}44`,
            backgroundColor: `${member.accent}18`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: '32px',
              color: member.accent,
              letterSpacing: '0.04em',
            }}>{member.initials}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '28px 28px 32px' }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: '30px',
          color: '#3D3530',
          marginBottom: '6px',
        }}>{member.name}</div>

        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '10px',
          fontWeight: 400,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: member.accent,
          marginBottom: '6px',
        }}>{member.title}</div>

        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '11.5px',
          fontWeight: 300,
          color: '#A89E95',
          marginBottom: '18px',
          letterSpacing: '0.03em',
        }}>{member.school}</div>

        <div style={{ width: '28px', height: '1px', background: '#D4C9BC', marginBottom: '18px' }} />

        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: '13.5px',
          lineHeight: 1.75,
          color: '#7A6E65',
          margin: 0,
        }}>{member.bio}</p>
      </div>
    </div>
  );
}
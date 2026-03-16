import { useState, useEffect } from 'react';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: '18px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '0',
        padding: '12px 20px',
        borderRadius: '100px',
        background: scrolled ? 'rgba(250, 247, 242, 0.92)' : 'rgba(250, 247, 242, 0.78)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(201, 168, 112, 0.22)',
        boxShadow: scrolled
          ? '0 6px 28px rgba(44, 40, 37, 0.10)'
          : '0 2px 14px rgba(44, 40, 37, 0.05)',
        transition: 'all 0.35s ease',
        whiteSpace: 'nowrap',
        maxWidth: 'calc(100vw - 40px)',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '18px',
          fontWeight: 300,
          letterSpacing: '0.2em',
          color: '#2C2825',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '0',
          marginRight: '28px',
        }}
      >
        AURORE
      </button>

      {/* Links — hidden on mobile */}
      <div className="hidden md:flex" style={{ gap: '24px', alignItems: 'center', marginRight: '28px' }}>
        {[['Treatments', 'treatments'], ['Process', 'process'], ['Results', 'results'], ['Contact', 'contact']].map(([label, id]) => (
          <NavLink key={id} label={label} onClick={() => scrollTo(id)} />
        ))}
      </div>

      {/* Book Now */}
      <BookButton onClick={() => scrollTo('contact')} />
    </nav>
  );
}

function NavLink({ label, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '10px',
        fontWeight: 400,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: hovered ? '#8A9E7E' : '#7A6E65',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '4px 0',
        transition: 'color 0.2s ease',
      }}
    >
      {label}
    </button>
  );
}

function BookButton({ onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '10px',
        fontWeight: 400,
        letterSpacing: '0.13em',
        textTransform: 'uppercase',
        color: '#FAF7F2',
        background: hovered ? '#3D3530' : '#2C2825',
        border: 'none',
        borderRadius: '100px',
        padding: '9px 20px',
        cursor: 'pointer',
        transition: 'background 0.2s ease',
        flexShrink: 0,
      }}
    >
      Book Now
    </button>
  );
}
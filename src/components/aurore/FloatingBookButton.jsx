import { useState } from 'react';
import { CalendarDays } from 'lucide-react';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function FloatingBookButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={() => scrollTo('contact')}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'fixed',
        bottom: '28px',
        right: '28px',
        zIndex: 999,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '13px 22px',
        borderRadius: '100px',
        background: hovered ? '#637A58' : '#8A9E7E',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 10px 28px rgba(99, 122, 88, 0.35)'
          : '0 4px 16px rgba(99, 122, 88, 0.25)',
      }}
    >
      <CalendarDays size={14} color="#FAF7F2" strokeWidth={1.8} />
      <span style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '10px',
        fontWeight: 400,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: '#FAF7F2',
      }}>
        Book Consultation
      </span>
    </button>
  );
}
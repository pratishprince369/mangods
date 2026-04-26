'use client';

import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll(); // check on mount
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '24px 48px',
        background: scrolled ? 'rgba(10,5,0,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-inter, Inter, sans-serif)',
          fontSize: '13px',
          fontWeight: 500,
          letterSpacing: '4px',
          color: 'var(--cream)',
          textTransform: 'uppercase',
        }}
      >
        Amara Gold
      </span>

      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        {(['Origin', 'Process', 'Shop'] as const).map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              fontFamily: 'var(--font-inter, Inter, sans-serif)',
              fontSize: '12px',
              letterSpacing: '2px',
              color: 'var(--cream-muted)',
              textDecoration: 'none',
              textTransform: 'uppercase',
              transition: 'color 0.3s ease',
              cursor: 'none',
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = 'var(--amber)')
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = 'var(--cream-muted)')
            }
          >
            {link}
          </a>
        ))}

        <button
          data-cursor-expand
          style={{
            fontFamily: 'var(--font-inter, Inter, sans-serif)',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'var(--amber)',
            background: 'transparent',
            border: '1px solid var(--amber)',
            padding: '8px 20px',
            borderRadius: '2px',
            cursor: 'none',
            transition: 'background 0.3s ease, color 0.3s ease',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = 'var(--amber)';
            el.style.color = 'var(--bg-deep)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = 'transparent';
            el.style.color = 'var(--amber)';
          }}
        >
          Order Now
        </button>
      </div>
    </nav>
  );
}

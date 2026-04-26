import React from 'react';

const columns = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12" stroke="#C97B1A" strokeWidth="1" />
        <circle cx="16" cy="16" r="6" fill="rgba(201,123,26,0.2)" />
        <circle cx="16" cy="16" r="2" fill="#C97B1A" />
      </svg>
    ),
    label: 'Single Origin',
    heading: 'Sourced from\none grove.',
    body: 'Every Alphonso mango in this bottle comes from a single certified farm in Ratnagiri, Maharashtra.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 24 Q16 8 24 24" stroke="#C97B1A" strokeWidth="1" fill="none" />
        <circle cx="16" cy="14" r="3" fill="rgba(201,123,26,0.3)" stroke="#C97B1A" strokeWidth="1" />
      </svg>
    ),
    label: 'Cold Pressed',
    heading: 'Never touched\nby heat.',
    body: 'Cold-pressed at 2°C. No pasteurization. No HPP. Just mango juice extracted the way nature intended.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="10" y="6" width="12" height="20" rx="2" stroke="#C97B1A" strokeWidth="1" />
        <line x1="13" y1="12" x2="19" y2="12" stroke="#C97B1A" strokeWidth="1" />
        <line x1="13" y1="16" x2="19" y2="16" stroke="#C97B1A" strokeWidth="1" />
      </svg>
    ),
    label: 'Small Batch',
    heading: 'Numbered.\nLimited.',
    body: 'Each batch is numbered. When a harvest sells out, it sells out. We never compromise for volume.',
  },
];

export default function OriginSection() {
  return (
    <section
      id="origin"
      style={{
        background: 'var(--bg-section)',
        padding: '120px 48px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
        }}
      >
        {columns.map((col, i) => (
          <div
            key={i}
            style={{
              padding: '0 60px',
              borderLeft: i > 0 ? '1px solid rgba(201,123,26,0.12)' : 'none',
            }}
          >
            <div style={{ marginBottom: '24px' }}>{col.icon}</div>

            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-inter, Inter, sans-serif)',
                fontSize: '11px',
                letterSpacing: '4px',
                color: 'var(--amber)',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              {col.label}
            </span>

            <h3
              style={{
                fontFamily: 'var(--font-cormorant, "Cormorant Garamond", serif)',
                fontSize: '26px',
                fontWeight: 500,
                color: 'var(--cream)',
                lineHeight: 1.3,
                whiteSpace: 'pre-line',
                marginBottom: '20px',
              }}
            >
              {col.heading}
            </h3>

            <p
              style={{
                fontFamily: 'var(--font-inter, Inter, sans-serif)',
                fontSize: '15px',
                fontWeight: 300,
                color: 'var(--cream-muted)',
                lineHeight: 1.85,
              }}
            >
              {col.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

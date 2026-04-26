'use client';

import { useState } from 'react';

const cards = [
  {
    percentage: '100%',
    name: 'Alphonso Mango',
    note: 'Single-origin Ratnagiri Alphonso. Cold-pressed within hours of harvest.',
    ring: 'var(--amber)',
  },
  {
    percentage: '0%',
    name: 'Added Sugar',
    note: 'The Alphonso is already the sweetest mango on earth. We never add a gram more.',
    ring: 'rgba(201,123,26,0.4)',
  },
  {
    percentage: '0%',
    name: 'Preservatives',
    note: 'No additives. No shelf-life tricks. Just cold pressing and glass.',
    ring: 'rgba(201,123,26,0.4)',
  },
];

function IngredientCard({ card }: { card: typeof cards[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${hovered ? 'rgba(201,123,26,0.5)' : 'rgba(201,123,26,0.15)'}`,
        borderRadius: '4px',
        padding: '40px',
        transform: hovered ? 'translateY(-4px)' : 'none',
        transition: 'border-color 0.3s ease, transform 0.3s ease',
        cursor: 'default',
      }}
    >
      <div
        style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          border: `2px solid ${card.ring}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '28px',
          background: 'rgba(201,123,26,0.05)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-cormorant, "Cormorant Garamond", serif)',
            fontSize: '22px',
            fontWeight: 500,
            color: 'var(--amber)',
          }}
        >
          {card.percentage}
        </span>
      </div>

      <h3
        style={{
          fontFamily: 'var(--font-cormorant, "Cormorant Garamond", serif)',
          fontSize: '26px',
          fontWeight: 500,
          color: 'var(--cream)',
          marginBottom: '16px',
        }}
      >
        {card.name}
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
        {card.note}
      </p>
    </div>
  );
}

export default function IngredientsSection() {
  return (
    <section
      id="shop"
      style={{
        background: 'var(--bg-section)',
        padding: '120px 48px',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
        }}
      >
        {cards.map((card, i) => (
          <IngredientCard key={i} card={card} />
        ))}
      </div>
    </section>
  );
}

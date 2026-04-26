export default function FinalCTA() {
  return (
    <section
      style={{
        background: 'linear-gradient(180deg, var(--bg-section) 0%, var(--bg-deep) 100%)',
        padding: '160px 48px',
        textAlign: 'center',
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-cormorant, "Cormorant Garamond", serif)',
          fontSize: 'clamp(48px, 6vw, 80px)',
          fontWeight: 300,
          color: 'var(--cream)',
          marginBottom: '24px',
          lineHeight: 1.0,
        }}
      >
        Taste the Gold.
      </h2>

      <p
        style={{
          fontFamily: 'var(--font-inter, Inter, sans-serif)',
          fontSize: '15px',
          fontWeight: 300,
          color: 'var(--cream-muted)',
          marginBottom: '56px',
          letterSpacing: '1px',
        }}
      >
        Small batch. Cold pressed. Ships worldwide.
      </p>

      <button data-cursor-expand className="btn-amber">
        Shop the Bottle →
      </button>
    </section>
  );
}

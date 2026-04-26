export default function ProcessQuote() {
  return (
    <section
      id="process"
      style={{
        background: 'var(--bg-deep)',
        padding: '140px 48px',
        textAlign: 'center',
      }}
    >
      <blockquote
        style={{
          fontFamily: 'var(--font-cormorant, "Cormorant Garamond", serif)',
          fontSize: 'clamp(32px, 4vw, 52px)',
          fontWeight: 400,
          fontStyle: 'italic',
          color: 'var(--cream)',
          lineHeight: 1.3,
          maxWidth: '800px',
          margin: '0 auto',
        }}
      >
        From grove to glass
        <br />
        in under 24 hours.
      </blockquote>

      <div
        style={{
          width: '60px',
          height: '1px',
          background: 'var(--amber)',
          margin: '48px auto 0',
        }}
        aria-hidden="true"
      />
    </section>
  );
}

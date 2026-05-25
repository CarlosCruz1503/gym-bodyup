export function SectionHead({ kicker, number, title, lead }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      gap: 'clamp(12px, 2vw, 24px)',
      alignItems: 'start',
      marginBottom: 'clamp(32px, 5vw, 56px)',
    }}>
      <div className="mono" style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', paddingTop: 8 }}>
        <div style={{ color: 'var(--muted)' }}>{number}</div>
        <div style={{ marginTop: 4 }}>{kicker}</div>
      </div>
      <div>
        <h2 className="display" style={{ fontSize: 'clamp(36px, 6vw, 104px)' }}>{title}</h2>
        {lead && (
          <p style={{ marginTop: 20, maxWidth: 640, fontSize: 'clamp(15px, 1.8vw, 18px)', color: 'var(--muted)', lineHeight: 1.45 }}>
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}

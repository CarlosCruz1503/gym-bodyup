export function Ticker({ items, accent = 'var(--accent)' }) {
  const content = items.join('  ✦  ');
  return (
    <div style={{
      borderTop: 'var(--border-thick) solid var(--line)',
      borderBottom: 'var(--border-thick) solid var(--line)',
      background: accent,
      color: '#0a0a0a',
      overflow: 'hidden',
      padding: '18px 0',
      whiteSpace: 'nowrap',
    }}>
      <div style={{
        display: 'inline-block',
        animation: 'ticker 30s linear infinite',
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 'clamp(20px, 3vw, 28px)',
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
      }}>
        <span style={{ paddingRight: 40 }}>{content}</span>
        <span style={{ paddingRight: 40 }}>{content}</span>
        <span style={{ paddingRight: 40 }}>{content}</span>
      </div>
    </div>
  );
}

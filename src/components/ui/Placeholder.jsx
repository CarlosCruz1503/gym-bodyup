export function Placeholder({ label = 'IMAGEN', aspect = '1/1', tone = 'dark', style = {} }) {
  const stripeColor = tone === 'light' ? 'rgba(0,0,0,0.10)' : 'rgba(244,241,234,0.08)';
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: aspect,
        background: `repeating-linear-gradient(45deg, var(--card) 0 14px, ${stripeColor} 14px 15px)`,
        border: 'var(--border-thick) solid var(--line)',
        overflow: 'hidden',
        ...style,
      }}
    >
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', padding: 16 }}>
        <span className="mono" style={{
          fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase',
          background: 'var(--fg)', color: 'var(--bg)', padding: '4px 8px',
        }}>
          ▢ {label}
        </span>
      </div>
    </div>
  );
}

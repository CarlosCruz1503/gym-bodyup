export function Tag({ children, color = 'var(--accent)', style = {} }) {
  return (
    <span
      className="mono"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 9px',
        background: color,
        color: '#0a0a0a',
        fontSize: 10,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        fontWeight: 700,
        border: '2px solid #0a0a0a',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

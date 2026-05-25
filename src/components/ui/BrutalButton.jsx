import { useState } from 'react';

const variants = {
  primary: { background: 'var(--accent)', color: '#0a0a0a', borderColor: '#0a0a0a' },
  hot:     { background: 'var(--hot)',    color: '#fff',    borderColor: 'var(--line)' },
  ghost:   { background: 'transparent',  color: 'var(--fg)', borderColor: 'var(--line)' },
  solid:   { background: 'var(--fg)',    color: 'var(--bg)', borderColor: 'var(--line)' },
};

const base = {
  fontFamily: "'Archivo Black', sans-serif",
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  fontSize: 14,
  padding: '18px 28px',
  border: 'var(--border-thick) solid var(--line)',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 12,
  transition: 'transform 0.08s ease, box-shadow 0.08s ease, background 0.15s',
  cursor: 'pointer',
  userSelect: 'none',
  lineHeight: 1,
};

export function BrutalButton({ children, variant = 'primary', onClick, style = {}, as = 'button', href, ...rest }) {
  const [pressed, setPressed] = useState(false);
  const [hover, setHover] = useState(false);

  const shadow = pressed
    ? '0 0 0 var(--line)'
    : hover
    ? '8px 8px 0 var(--line)'
    : '5px 5px 0 var(--line)';
  const transform = pressed ? 'translate(3px,3px)' : hover ? 'translate(-2px,-2px)' : 'translate(0,0)';

  const Tag = as;
  return (
    <Tag
      onClick={onClick}
      href={href}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      style={{ ...base, ...variants[variant], boxShadow: shadow, transform, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

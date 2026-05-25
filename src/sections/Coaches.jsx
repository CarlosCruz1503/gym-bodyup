import { useState } from 'react';
import { COACHES } from '../data';
import { SectionHead, Placeholder } from '../components/ui';
import { useInView } from '../hooks/useInView';

function CoachCard({ coach, index }) {
  const [hover, setHover] = useState(false);
  const totalCols = 3;
  const row = Math.floor(index / totalCols);
  const col = index % totalCols;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRight: col < 2 ? '2px solid var(--line)' : 'none',
        borderBottom: row === 0 ? '2px solid var(--line)' : 'none',
        background: hover ? coach.color : 'transparent',
        color: hover ? (coach.color === 'var(--fg)' ? 'var(--bg)' : '#0a0a0a') : 'var(--fg)',
        transition: 'background 0.18s, color 0.18s',
        position: 'relative',
      }}
    >
      <Placeholder
        label={coach.name.toUpperCase()}
        aspect="4/5"
        tone={hover ? 'light' : 'dark'}
        style={{ border: 'none', borderBottom: '2px solid var(--line)' }}
      />
      <div style={{ padding: 'clamp(14px, 2vw, 20px) clamp(14px, 2vw, 22px)' }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', opacity: 0.7 }}>{coach.role}</div>
        <h3 className="display" style={{ fontSize: 'clamp(18px, 2vw, 26px)', marginTop: 6 }}>{coach.name}</h3>
        <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
          {coach.badges.map((b) => (
            <span key={b} className="mono" style={{
              fontSize: 9, letterSpacing: '0.1em', padding: '3px 6px',
              border: `2px solid ${hover ? (coach.color === 'var(--fg)' ? 'var(--bg)' : '#0a0a0a') : 'var(--line)'}`,
              fontWeight: 700,
            }}>{b}</span>
          ))}
        </div>
      </div>
      <div style={{
        position: 'absolute', top: 16, right: 16,
        background: hover ? 'var(--bg)' : coach.color,
        color: hover ? 'var(--fg)' : (coach.color === 'var(--fg)' ? 'var(--bg)' : '#0a0a0a'),
        border: '2px solid var(--line)', padding: '6px 10px',
        fontFamily: "'Archivo Black', sans-serif", fontSize: 14,
      }}>
        {coach.years} AÑOS
      </div>
    </div>
  );
}

export function Coaches() {
  const [ref, visible] = useInView();

  return (
    <section id="coaches" style={{ padding: 'clamp(64px, 8vw, 120px) 0', background: 'var(--bg)' }}>
      <div className="container">
        <SectionHead
          number="04 / EQUIPO"
          kicker="COACHES Y MAESTROS"
          title={<>La gente que <span style={{ color: 'var(--hot)' }}>te empuja.</span></>}
          lead="Coaches certificados, atletas activos, profesionales que llevan años haciendo lo suyo. Sin influencers de fin de semana."
        />
        <div ref={ref} style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          border: 'var(--border-thick) solid var(--line)',
          opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease',
        }} className="coach-grid">
          {COACHES.map((c, i) => (
            <CoachCard key={c.name} coach={c} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) { .coach-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 520px) { .coach-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

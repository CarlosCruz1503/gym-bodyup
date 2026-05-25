import { useState } from 'react';
import { ACTIVITIES } from '../data';
import { SectionHead, BrutalButton, Placeholder, Arrow } from '../components/ui';
import { useInView } from '../hooks/useInView';

export function Activities() {
  const [active, setActive] = useState('boxeo');
  const [ref, visible] = useInView();
  const a = ACTIVITIES.find((x) => x.id === active);

  return (
    <section id="actividades" style={{ padding: 'clamp(64px, 8vw, 120px) 0' }}>
      <div className="container">
        <SectionHead
          number="01 / DISCIPLINAS"
          kicker="QUÉ VAS A ENTRENAR"
          title={<>Cuatro disciplinas.<br />Un solo nivel: <span style={{ color: 'var(--accent)' }}>brutal.</span></>}
          lead="Elige una, combínalas todas. Todas las clases incluidas en cualquier plan. Sin extras escondidos."
        />

        {/* Tabs */}
        <div style={{
          display: 'flex',
          borderTop: 'var(--border-thick) solid var(--line)',
          borderBottom: 'var(--border-thick) solid var(--line)',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
        }}>
          {ACTIVITIES.map((act, i) => {
            const isActive = act.id === active;
            return (
              <button
                key={act.id}
                onClick={() => setActive(act.id)}
                style={{
                  flex: '1 0 auto',
                  padding: 'clamp(16px, 2vw, 26px) clamp(16px, 2vw, 28px)',
                  background: isActive ? act.color : 'transparent',
                  color: isActive ? (act.color === 'var(--fg)' ? 'var(--bg)' : '#0a0a0a') : 'var(--fg)',
                  borderRight: i < ACTIVITIES.length - 1 ? 'var(--border-thick) solid var(--line)' : 'none',
                  fontFamily: "'Archivo Black', sans-serif",
                  fontSize: 'clamp(16px, 2vw, 24px)',
                  textAlign: 'left', textTransform: 'uppercase', letterSpacing: '0.02em',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                  minWidth: 'clamp(120px, 20vw, 220px)',
                  transition: 'background 0.15s, color 0.15s',
                  scrollSnapAlign: 'start',
                }}
              >
                <span>
                  <span style={{ opacity: 0.5 }}>{String(i + 1).padStart(2, '0')}·</span> {act.name}
                </span>
                {isActive && <span style={{ fontSize: '0.75em' }}>▶</span>}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div ref={ref} style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          borderBottom: 'var(--border-thick) solid var(--line)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }} className="act-grid">
          {/* Info */}
          <div style={{ padding: 'clamp(24px, 4vw, 48px) clamp(20px, 3vw, 40px)', borderRight: 'var(--border-thick) solid var(--line)' }}>
            <div className="mono" style={{ color: 'var(--muted)', fontSize: 12, letterSpacing: '0.14em' }}>
              {a.tagline}
            </div>
            <h3 className="display" style={{ fontSize: 'clamp(40px, 5vw, 88px)', marginTop: 12 }}>{a.name}</h3>
            <p style={{ marginTop: 20, fontSize: 'clamp(15px, 1.8vw, 17px)', color: 'var(--muted)', lineHeight: 1.55, maxWidth: 480 }}>
              {a.desc}
            </p>

            {/* Meta */}
            <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '2px solid var(--line)' }}>
              {[
                ['DURACIÓN', a.duration],
                ['FRECUENCIA', a.sessions],
              ].map(([k, v]) => (
                <div key={k} style={{ padding: 'clamp(10px, 2vw, 16px)', borderRight: '2px solid var(--line)' }}>
                  <div className="label" style={{ color: 'var(--muted)', fontSize: 9 }}>{k}</div>
                  <div className="display" style={{ fontSize: 'clamp(14px, 2vw, 22px)', marginTop: 6 }}>{v}</div>
                </div>
              ))}
              <div style={{ padding: 'clamp(10px, 2vw, 16px)' }}>
                <div className="label" style={{ color: 'var(--muted)', fontSize: 9 }}>INTENSIDAD</div>
                <div style={{ display: 'flex', gap: 3, marginTop: 8 }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div key={n} style={{
                      width: 10, height: 18,
                      background: n <= a.intensity ? a.color : 'transparent',
                      border: '2px solid var(--line)',
                    }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Bullets */}
            <ul style={{ marginTop: 28, listStyle: 'none', display: 'grid', gap: 10 }}>
              {a.bullets.map((b) => (
                <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 12, height: 12, background: a.color, border: '2px solid var(--line)', flexShrink: 0 }} />
                  <span className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{b}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: 36 }}>
              <BrutalButton variant="solid">RESERVA CLASE <Arrow /></BrutalButton>
            </div>
          </div>

          {/* Image */}
          <div style={{ position: 'relative', minHeight: 'clamp(300px, 40vw, 480px)' }}>
            <Placeholder
              label={`${a.name} — ACCIÓN`}
              style={{ position: 'absolute', inset: 0, aspectRatio: 'auto', height: '100%', border: 'none' }}
            />
            <div style={{
              position: 'absolute', top: 24, left: 24,
              background: a.color,
              color: a.color === 'var(--fg)' ? 'var(--bg)' : '#0a0a0a',
              border: 'var(--border-thick) solid var(--line)',
              padding: '8px 12px',
            }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', fontWeight: 700 }}>
                /{String(ACTIVITIES.findIndex((x) => x.id === a.id) + 1).padStart(2, '0')} {a.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .act-grid { grid-template-columns: 1fr !important; }
          .act-grid > div:first-child { border-right: none !important; border-bottom: var(--border-thick) solid var(--line); }
          .act-grid > div:last-child { min-height: 260px !important; }
        }
      `}</style>
    </section>
  );
}

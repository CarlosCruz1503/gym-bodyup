import { useState } from 'react';
import { SCHEDULE, TYPE_COLORS } from '../data';
import { SectionHead } from '../components/ui';

const FILTER_TYPES = [
  ['all', 'TODAS', 'var(--fg)'],
  ['boxeo', 'BOXEO', 'var(--hot)'],
  ['zumba', 'ZUMBA', 'var(--accent)'],
  ['taekwondo', 'TAEKWONDO', 'var(--fg)'],
  ['personalizado', 'PERSONAL.', 'var(--accent)'],
];

export function Schedule() {
  const [filter, setFilter] = useState('all');

  return (
    <section id="horarios" style={{ padding: 'clamp(64px, 8vw, 120px) 0', borderTop: 'var(--border-thick) solid var(--line)' }}>
      <div className="container">
        <SectionHead
          number="03 / AGENDA"
          kicker="HORARIO DE CLASES"
          title={<>La semana <span style={{ background: 'var(--accent)', color: '#0a0a0a', padding: '0 0.1em' }}>completa.</span></>}
          lead="Reserva tu cupo desde la app. Los rojos están llenos — entra a lista de espera. Cancelación gratis hasta 2 horas antes."
        />

        {/* Filter */}
        <div style={{
          display: 'flex', gap: 0, marginBottom: 24,
          flexWrap: 'wrap',
          border: '2px solid var(--line)', width: 'fit-content',
          overflowX: 'auto',
        }}>
          {FILTER_TYPES.map(([id, label, color], i) => {
            const isActive = filter === id;
            return (
              <button key={id} onClick={() => setFilter(id)} style={{
                padding: 'clamp(8px, 1.5vw, 10px) clamp(10px, 2vw, 16px)',
                background: isActive ? color : 'transparent',
                color: isActive ? (color === 'var(--fg)' ? 'var(--bg)' : '#0a0a0a') : 'var(--fg)',
                borderRight: i < FILTER_TYPES.length - 1 ? '2px solid var(--line)' : 'none',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 'clamp(9px, 1.5vw, 11px)', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700,
                whiteSpace: 'nowrap',
              }}>{label}</button>
            );
          })}
        </div>

        {/* Grid */}
        <div style={{ border: 'var(--border-thick) solid var(--line)', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, minmax(140px, 1fr))',
            minWidth: 980,
          }}>
            {SCHEDULE.map((d, di) => (
              <div key={d.day} style={{ borderRight: di < SCHEDULE.length - 1 ? '2px solid var(--line)' : 'none' }}>
                <div style={{
                  padding: '14px 12px',
                  background: 'var(--fg)', color: 'var(--bg)',
                  fontFamily: "'Archivo Black', sans-serif",
                  textTransform: 'uppercase', letterSpacing: '0.06em',
                  fontSize: 18, borderBottom: '2px solid var(--line)', textAlign: 'center',
                }}>{d.day}</div>
                <div>
                  {d.classes.map((c, ci) => {
                    const dimmed = filter !== 'all' && c.type !== filter;
                    const full = c.spots === 0;
                    return (
                      <div key={ci} style={{
                        padding: '12px',
                        borderBottom: ci < d.classes.length - 1 ? '2px dashed var(--line)' : 'none',
                        opacity: dimmed ? 0.15 : 1,
                        transition: 'opacity 0.15s',
                        cursor: full ? 'not-allowed' : 'pointer',
                        position: 'relative',
                      }}
                        onMouseEnter={(e) => {
                          if (!dimmed && !full) {
                            e.currentTarget.style.background = TYPE_COLORS[c.type];
                            e.currentTarget.style.color = c.type === 'taekwondo' ? 'var(--bg)' : '#0a0a0a';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.color = 'var(--fg)';
                        }}
                      >
                        <div className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', fontWeight: 700 }}>{c.time}</div>
                        <div style={{ fontWeight: 600, fontSize: 13, marginTop: 4, lineHeight: 1.25 }}>{c.name}</div>
                        <div className="mono" style={{ fontSize: 10, letterSpacing: '0.08em', marginTop: 6, opacity: 0.7 }}>
                          {c.coach}
                        </div>
                        <div style={{
                          position: 'absolute', top: 10, right: 10,
                          fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                          color: full || c.spots < 3 ? 'var(--hot)' : 'currentColor',
                          fontWeight: 700,
                        }}>
                          {full ? 'LLENO' : `${c.spots} ●`}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

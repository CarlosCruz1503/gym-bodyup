import { BrutalButton, Tag, Placeholder, Ticker, Arrow } from '../components/ui';
import { useInView } from '../hooks/useInView';

const STATS = [
  ['+1.200', 'MIEMBROS'],
  ['18', 'COACHES'],
  ['60+', 'CLASES/SEM'],
  ['24/7', 'ACCESO'],
];

export function Hero() {
  const [ref, visible] = useInView();

  return (
    <section id="hero" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ paddingTop: 'clamp(40px, 6vw, 56px)', paddingBottom: 0 }}>
        <div ref={ref} style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 'clamp(24px, 4vw, 40px)',
          alignItems: 'end',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }} className="hero-grid">

          {/* Left */}
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
              <Tag color="var(--accent)">● ABIERTO 24/7</Tag>
              <Tag color="var(--hot)" style={{ color: '#fff', borderColor: 'var(--fg)' }}>
                NUEVA SEDE — CHAPINERO
              </Tag>
            </div>

            <h1 className="display" style={{ fontSize: 'clamp(64px, 12vw, 220px)' }}>
              SUDA.<br />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.15em', flexWrap: 'wrap' }}>
                <span>PEGA.</span>
                <span style={{
                  background: 'var(--accent)', color: '#0a0a0a',
                  padding: '0 0.12em', border: 'var(--border-thick) solid var(--line)',
                  transform: 'rotate(-2deg)', display: 'inline-block',
                }}>VIVE</span>
              </span>
              <br />FUERTE.
            </h1>

            <p style={{
              marginTop: 32, maxWidth: 520,
              fontSize: 'clamp(16px, 2vw, 19px)', lineHeight: 1.5, color: 'var(--muted)',
            }}>
              Un gimnasio sin filtros para profesionales que entrenan en serio.
              Boxeo, zumba, taekwondo y personalizado bajo un mismo techo.
              Sin contratos eternos. Sin letra pequeña.
            </p>

            <div style={{ display: 'flex', gap: 16, marginTop: 36, flexWrap: 'wrap' }}>
              <BrutalButton variant="primary">PRUEBA GRATIS — 3 DÍAS <Arrow /></BrutalButton>
              <BrutalButton variant="ghost">VER PLANES</BrutalButton>
            </div>

            {/* Stats */}
            <div style={{
              marginTop: 56,
              display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
              borderTop: '2px solid var(--line)',
            }} className="hero-stats">
              {STATS.map(([n, l]) => (
                <div key={l} style={{ padding: 'clamp(10px, 2vw, 16px) 0', borderRight: '2px solid var(--line)' }}>
                  <div className="display" style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}>{n}</div>
                  <div className="label" style={{ marginTop: 4, color: 'var(--muted)', fontSize: 10 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div style={{ position: 'relative', paddingBottom: 0 }}>
            <Placeholder label="ATLETA / BOXEO — RETRATO" aspect="3/4" />
            <div style={{
              position: 'absolute', bottom: -20, left: -20,
              background: 'var(--hot)', color: '#fff',
              border: 'var(--border-thick) solid var(--line)',
              padding: '14px 18px', transform: 'rotate(-3deg)',
            }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em' }}>HOY</div>
              <div className="display" style={{ fontSize: 22 }}>BOXEO 18:30</div>
            </div>
            <div style={{
              position: 'absolute', top: 20, right: -16,
              background: 'var(--bg)', color: 'var(--fg)',
              border: 'var(--border-thick) solid var(--line)',
              padding: '10px 14px', transform: 'rotate(2deg)',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <div style={{ width: 8, height: 8, background: 'var(--accent)' }} />
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.14em' }}>EN VIVO · ZUMBA SALÓN 2</span>
            </div>
          </div>
        </div>
        <div style={{ height: 'clamp(40px, 6vw, 80px)' }} />
      </div>

      <Ticker items={['BOXEO', 'ZUMBA', 'TAEKWONDO', 'PERSONALIZADO', 'FUERZA', 'CARDIO', 'MOVILIDAD']} />

      <style>{`
        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-grid > div:last-child { display: none; }
          .hero-stats { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-stats > div:nth-child(2) { border-right: none !important; }
          .hero-stats > div:nth-child(3),
          .hero-stats > div:nth-child(4) { border-top: 2px solid var(--line); }
        }
      `}</style>
    </section>
  );
}

import { SectionHead, BrutalButton, Arrow } from '../components/ui';

export function Location() {
  return (
    <section id="contacto" style={{ padding: 'clamp(64px, 8vw, 120px) 0', borderTop: 'var(--border-thick) solid var(--line)' }}>
      <div className="container">
        <SectionHead
          number="05 / DÓNDE"
          kicker="UBICACIÓN Y CONTACTO"
          title={<>Pasa por la <span style={{ background: 'var(--accent)', color: '#0a0a0a', padding: '0 0.1em' }}>jaula.</span></>}
          lead="Dos sedes. Una vibra. Reserva tu día de prueba o pásate sin avisar — la primera clase corre por nuestra cuenta."
        />

        <div style={{
          display: 'grid', gridTemplateColumns: '1.2fr 1fr',
          border: 'var(--border-thick) solid var(--line)',
        }} className="loc-grid">
          {/* Map */}
          <div style={{
            position: 'relative', minHeight: 'clamp(280px, 40vw, 520px)',
            background: 'var(--card)',
            borderRight: 'var(--border-thick) solid var(--line)',
            overflow: 'hidden',
          }}>
            <svg viewBox="0 0 600 520" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
              <defs>
                <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--muted)" strokeWidth="0.5" opacity="0.5" />
                </pattern>
              </defs>
              <rect width="600" height="520" fill="url(#g)" />
              <path d="M0,180 L600,160" stroke="var(--fg)" strokeWidth="6" opacity="0.5" />
              <path d="M0,340 L600,360" stroke="var(--fg)" strokeWidth="6" opacity="0.5" />
              <path d="M180,0 L200,520" stroke="var(--fg)" strokeWidth="6" opacity="0.5" />
              <path d="M420,0 L400,520" stroke="var(--fg)" strokeWidth="6" opacity="0.5" />
              <path d="M0,260 L600,260" stroke="var(--fg)" strokeWidth="3" opacity="0.3" strokeDasharray="8 8" />
              <g transform="translate(300, 240)">
                <rect x="-30" y="-30" width="60" height="60" fill="var(--accent)" stroke="var(--line)" strokeWidth="4" />
                <text x="0" y="6" textAnchor="middle" fontFamily="Archivo Black" fontSize="22" fill="#0a0a0a">B</text>
                <line x1="0" y1="30" x2="0" y2="60" stroke="var(--line)" strokeWidth="4" />
                <circle cx="0" cy="64" r="4" fill="var(--line)" />
              </g>
            </svg>
            <div style={{
              position: 'absolute', top: 20, left: 20,
              background: 'var(--bg)', border: '2px solid var(--line)',
              padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'center',
            }}>
              <div style={{ width: 10, height: 10, background: 'var(--accent)' }} />
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700 }}>
                SEDE CHAPINERO
              </span>
            </div>
          </div>

          {/* Info */}
          <div style={{ padding: 'clamp(24px, 3vw, 40px) clamp(20px, 3vw, 36px)' }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--muted)' }}>SEDE PRINCIPAL</div>
            <h3 className="display" style={{ fontSize: 'clamp(28px, 3vw, 36px)', marginTop: 8 }}>CHAPINERO</h3>
            <p style={{ marginTop: 12, color: 'var(--muted)', fontSize: 15 }}>Cra. 13 #63-45, Chapinero · Bogotá</p>

            <div style={{ display: 'grid', gap: 14, marginTop: 28 }}>
              {[
                ['HORARIO', 'L–V 05:00–23:00 · S–D 07:00–20:00'],
                ['TELÉFONO', '+57 312 555 0144'],
                ['EMAIL', 'hola@bodyup.gym'],
                ['WHATSAPP', '+57 312 555 0144'],
              ].map(([k, v]) => (
                <div key={k} style={{ borderTop: '2px solid var(--line)', paddingTop: 10 }}>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--muted)' }}>{k}</div>
                  <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <BrutalButton variant="primary" style={{ justifyContent: 'center' }}>
                RESERVAR PRUEBA GRATIS <Arrow />
              </BrutalButton>
              <BrutalButton variant="ghost" style={{ justifyContent: 'center' }}>
                VER OTRA SEDE — USAQUÉN
              </BrutalButton>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .loc-grid { grid-template-columns: 1fr !important; }
          .loc-grid > div:first-child { border-right: none !important; border-bottom: var(--border-thick) solid var(--line); }
        }
      `}</style>
    </section>
  );
}

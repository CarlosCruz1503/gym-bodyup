export function Footer() {
  return (
    <footer style={{ background: 'var(--fg)', color: 'var(--bg)', borderTop: 'var(--border-thick) solid var(--line)' }}>
      <div className="container" style={{ padding: 'clamp(48px, 6vw, 80px) clamp(16px, 4vw, 32px) clamp(24px, 4vw, 40px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 'clamp(24px, 4vw, 40px)' }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 48, height: 48, background: 'var(--accent)',
                border: '3px solid var(--bg)',
                display: 'grid', placeItems: 'center',
                fontFamily: "'Archivo Black', sans-serif", color: '#0a0a0a', fontSize: 24,
              }}>B</div>
              <span className="display" style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}>BODY UP</span>
            </div>
            <p style={{ marginTop: 20, maxWidth: 360, fontSize: 15, opacity: 0.7 }}>
              Gimnasio brutal. Coaches reales. Resultados verificables. Desde 2018 en Bogotá.
            </p>
          </div>

          {/* Links */}
          {[
            ['DISCIPLINAS', ['Boxeo', 'Zumba', 'Taekwondo', 'Personalizado']],
            ['EMPRESA', ['Sobre nosotros', 'Coaches', 'Sedes', 'Prensa']],
            ['LEGAL', ['Términos', 'Privacidad', 'Reglamento', 'PQR']],
          ].map(([title, items]) => (
            <div key={title}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', opacity: 0.6 }}>{title}</div>
              <ul style={{ listStyle: 'none', marginTop: 16, display: 'grid', gap: 10 }}>
                {items.map((item) => (
                  <li key={item} style={{ fontSize: 14 }}>
                    <a href="#" style={{ opacity: 0.8, transition: 'opacity 0.15s' }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = 0.8}
                    >{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{
          marginTop: 64, paddingTop: 24,
          borderTop: '2px solid rgba(10,10,10,0.2)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 16,
        }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', opacity: 0.6, textTransform: 'uppercase' }}>
            © 2026 BODY UP · BOGOTÁ, COL · NIT 901.XXX.XXX-X
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            {['IG', 'TT', 'YT', 'WA'].map((s) => (
              <a key={s} href="#" style={{
                width: 36, height: 36,
                border: '2px solid var(--bg)',
                display: 'grid', placeItems: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700, fontSize: 11,
                transition: 'background 0.15s, color 0.15s',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.color = 'var(--fg)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--bg)'; }}
              >{s}</a>
            ))}
          </div>
        </div>
      </div>

      {/* Banner */}
      <div style={{
        background: 'var(--accent)', color: '#0a0a0a',
        padding: 'clamp(10px, 2vw, 16px) 0',
        overflow: 'hidden', whiteSpace: 'nowrap',
      }}>
        <div className="display" style={{
          fontSize: 'clamp(48px, 8vw, 80px)',
          letterSpacing: '-0.01em', textAlign: 'center', lineHeight: 1,
        }}>
          BODY UP · BODY UP · BODY UP · BODY UP
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-grid > div:first-child { grid-column: 1 / -1; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

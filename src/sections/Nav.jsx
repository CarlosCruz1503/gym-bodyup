import { useState, useEffect } from 'react';
import { BrutalButton, Arrow } from '../components/ui';

const NAV_LINKS = [
  ['Disciplinas', 'actividades'],
  ['Planes', 'planes'],
  ['Horarios', 'horarios'],
  ['Coaches', 'coaches'],
  ['Contacto', 'contacto'],
];

function Logo() {
  return (
    <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
      <div style={{
        width: 36, height: 36, background: 'var(--accent)',
        border: '2px solid var(--line)',
        display: 'grid', placeItems: 'center',
        fontFamily: "'Archivo Black', sans-serif", color: '#0a0a0a', fontSize: 18,
        flexShrink: 0,
      }}>B</div>
      <span className="display" style={{ fontSize: 22 }}>BODY UP</span>
    </a>
  );
}

function MobileMenu({ onClose, theme, setTheme }) {
  return (
    <div className="mobile-menu-overlay" style={{ borderBottom: 'var(--border-thick) solid var(--line)' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px clamp(16px, 4vw, 32px)',
        borderBottom: 'var(--border-thick) solid var(--line)',
      }}>
        <Logo />
        <button
          onClick={onClose}
          aria-label="Cerrar menú"
          style={{
            width: 44, height: 44, border: '2px solid var(--line)',
            display: 'grid', placeItems: 'center',
            fontFamily: "'Archivo Black', sans-serif", fontSize: 20,
            background: 'var(--bg)',
          }}
        >✕</button>
      </div>

      {/* Links */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'clamp(16px, 4vw, 32px)' }}>
        {NAV_LINKS.map(([label, id], i) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={onClose}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '20px 0',
              borderBottom: i < NAV_LINKS.length - 1 ? '2px solid var(--line)' : 'none',
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(28px, 6vw, 40px)',
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
            }}
          >
            <span>{label}</span>
            <span style={{ opacity: 0.4, fontSize: '0.6em' }}>→</span>
          </a>
        ))}
      </nav>

      {/* Footer actions */}
      <div style={{
        padding: 'clamp(16px, 4vw, 32px)',
        display: 'flex', flexDirection: 'column', gap: 12,
        borderTop: 'var(--border-thick) solid var(--line)',
      }}>
        <BrutalButton variant="primary" style={{ justifyContent: 'center', fontSize: 16 }}>
          EMPIEZA HOY — 3 DÍAS GRATIS <Arrow />
        </BrutalButton>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          style={{
            padding: '14px',
            border: '2px solid var(--line)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase',
            background: 'var(--bg)',
          }}
        >
          {theme === 'dark' ? 'MODO CLARO' : 'MODO OSCURO'}
        </button>
      </div>
    </div>
  );
}

export function Nav({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'var(--bg)',
        borderBottom: 'var(--border-thick) solid var(--line)',
        transition: 'padding 0.15s',
      }}>
        <div className="container" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: scrolled ? '12px clamp(16px, 4vw, 32px)' : '18px clamp(16px, 4vw, 32px)',
          gap: 16,
        }}>
          <Logo />

          {/* Desktop nav */}
          <nav style={{ display: 'flex', gap: 28, alignItems: 'center' }}
            className="desktop-nav">
            {NAV_LINKS.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="mono" style={{
                fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase',
                borderBottom: '2px solid transparent', paddingBottom: 2,
                transition: 'border-color 0.15s',
              }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
              >{label}</a>
            ))}
          </nav>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Cambiar tema"
              style={{
                width: 40, height: 40, border: '2px solid var(--line)',
                display: 'grid', placeItems: 'center',
                background: 'var(--bg)',
                fontFamily: "'JetBrains Mono', monospace", fontSize: 14,
              }}
            >{theme === 'dark' ? '○' : '●'}</button>

            <BrutalButton variant="primary"
              style={{ padding: '12px 18px', fontSize: 12 }}
              className="cta-desktop"
            >
              EMPIEZA HOY <Arrow size={14} />
            </BrutalButton>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              className="hamburger"
              style={{
                width: 44, height: 44, border: '2px solid var(--line)',
                display: 'none', placeItems: 'center', flexDirection: 'column',
                gap: 5, padding: '10px 12px', background: 'var(--bg)',
              }}
            >
              <span style={{ width: '100%', height: 2, background: 'var(--fg)', display: 'block' }} />
              <span style={{ width: '100%', height: 2, background: 'var(--fg)', display: 'block' }} />
              <span style={{ width: '70%', height: 2, background: 'var(--fg)', display: 'block' }} />
            </button>
          </div>
        </div>

        <style>{`
          @media (max-width: 860px) {
            .desktop-nav { display: none !important; }
            .cta-desktop { display: none !important; }
            .hamburger { display: flex !important; }
          }
          @media (min-width: 861px) {
            .hamburger { display: none !important; }
            .cta-desktop { display: inline-flex !important; }
          }
        `}</style>
      </header>

      {menuOpen && (
        <MobileMenu
          onClose={() => setMenuOpen(false)}
          theme={theme}
          setTheme={setTheme}
        />
      )}
    </>
  );
}

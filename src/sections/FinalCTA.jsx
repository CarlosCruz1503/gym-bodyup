import { BrutalButton, Arrow } from '../components/ui';
import { useInView } from '../hooks/useInView';

const WA_NUMBER = '573014567890';

export function FinalCTA() {
  const [ref, visible] = useInView();

  return (
    <section style={{
      background: 'var(--accent)', color: '#0a0a0a',
      borderTop: 'var(--border-thick) solid var(--line)',
      padding: 'clamp(64px, 10vw, 120px) 0',
      position: 'relative', overflow: 'hidden',
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={ref} style={{
          maxWidth: 1000,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}>
          <div className="mono" style={{ fontSize: 12, letterSpacing: '0.18em', marginBottom: 24 }}>
            / 07 — LISTO?
          </div>
          <h2 className="display" style={{ fontSize: 'clamp(52px, 10vw, 180px)', lineHeight: 0.88 }}>
            DEJA DE<br />
            <span style={{ WebkitTextStroke: '3px #0a0a0a', color: 'transparent' }}>PENSARLO.</span><br />
            VEN A<br />
            ENTRENAR.
          </h2>
          <div style={{ marginTop: 48, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <BrutalButton style={{ background: '#0a0a0a', color: 'var(--accent)', borderColor: '#0a0a0a', fontSize: 'clamp(14px, 2vw, 18px)', padding: 'clamp(16px, 2vw, 22px) clamp(20px, 3vw, 36px)' }}>
              EMPIEZA CON 3 DÍAS GRATIS <Arrow size={20} />
            </BrutalButton>
            <BrutalButton
              as="a"
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              style={{ borderColor: '#0a0a0a', color: '#0a0a0a', fontSize: 'clamp(14px, 2vw, 18px)', padding: 'clamp(16px, 2vw, 22px) clamp(20px, 3vw, 36px)', textDecoration: 'none' }}
            >
              HABLA POR WHATSAPP
            </BrutalButton>
          </div>
        </div>
      </div>

      {/* Decorative */}
      <div style={{
        position: 'absolute', right: -80, top: 40,
        transform: 'rotate(8deg)', opacity: 0.1, pointerEvents: 'none',
        userSelect: 'none',
      }}>
        <div className="display" style={{ fontSize: 'clamp(120px, 18vw, 240px)', lineHeight: 0.9 }}>SUDA.</div>
      </div>
    </section>
  );
}

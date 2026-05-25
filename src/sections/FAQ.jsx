import { useState } from 'react';
import { FAQ_ITEMS } from '../data';
import { SectionHead } from '../components/ui';

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" style={{ padding: 'clamp(64px, 8vw, 120px) 0', background: 'var(--bg)' }}>
      <div className="container">
        <SectionHead
          number="06 / DUDAS"
          kicker="PREGUNTAS FRECUENTES"
          title={<>Lo que <span style={{ color: 'var(--accent)' }}>todos preguntan.</span></>}
          lead="¿Algo más? Escríbenos por WhatsApp — respondemos en menos de 10 minutos en horario laboral."
        />
        <div style={{ border: 'var(--border-thick) solid var(--line)' }}>
          {FAQ_ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderBottom: i < FAQ_ITEMS.length - 1 ? '2px solid var(--line)' : 'none' }}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  style={{
                    width: '100%', textAlign: 'left',
                    padding: 'clamp(18px, 2.5vw, 26px) clamp(16px, 3vw, 28px)',
                    display: 'flex', alignItems: 'center', gap: 'clamp(12px, 2vw, 20px)',
                    background: isOpen ? 'var(--accent)' : 'transparent',
                    color: isOpen ? '#0a0a0a' : 'var(--fg)',
                    transition: 'background 0.15s, color 0.15s',
                  }}
                  onMouseEnter={(e) => { if (!isOpen) e.currentTarget.style.background = 'var(--card)'; }}
                  onMouseLeave={(e) => { if (!isOpen) e.currentTarget.style.background = 'transparent'; }}
                >
                  <span className="mono" style={{ fontSize: 14, fontWeight: 700, minWidth: 32, flexShrink: 0 }}>
                    /{String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="display" style={{ fontSize: 'clamp(16px, 2.5vw, 28px)', flex: 1, letterSpacing: '-0.01em' }}>
                    {it.q}
                  </span>
                  <span style={{
                    width: 'clamp(28px, 4vw, 36px)', height: 'clamp(28px, 4vw, 36px)',
                    border: '2px solid currentColor',
                    display: 'grid', placeItems: 'center',
                    fontFamily: "'Archivo Black', sans-serif", fontSize: 22,
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
                    transition: 'transform 0.2s',
                    flexShrink: 0,
                  }}>+</span>
                </button>
                {isOpen && (
                  <div style={{
                    padding: '0 clamp(16px, 3vw, 28px) clamp(16px, 2.5vw, 28px) clamp(48px, 7vw, 84px)',
                    fontSize: 'clamp(14px, 2vw, 17px)', color: 'var(--muted)', lineHeight: 1.55, maxWidth: 820,
                  }}>
                    {it.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

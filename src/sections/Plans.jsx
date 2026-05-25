import { useState } from 'react';
import { PLANS } from '../data';
import { SectionHead, BrutalButton, Tag, Arrow } from '../components/ui';
import { useInView } from '../hooks/useInView';

function formatCOP(n) {
  return '$' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function PlanCard({ plan, annual, index, last }) {
  const [hover, setHover] = useState(false);
  const price = annual ? plan.annual : plan.monthly;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? plan.color : 'var(--bg)',
        color: hover ? plan.text : 'var(--fg)',
        padding: 'clamp(24px, 3vw, 40px) clamp(20px, 2.5vw, 32px)',
        borderRight: !last ? 'var(--border-thick) solid var(--line)' : 'none',
        position: 'relative',
        transition: 'background 0.18s, color 0.18s',
        display: 'flex', flexDirection: 'column',
        minHeight: 'clamp(480px, 50vw, 580px)',
      }}
    >
      {plan.highlight && (
        <div style={{
          position: 'absolute', top: -2, right: -2,
          background: 'var(--hot)', color: '#fff',
          border: 'var(--border-thick) solid var(--line)',
          padding: '6px 12px',
          fontFamily: "'Archivo Black', sans-serif",
          fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
        }}>★ MÁS ELEGIDO</div>
      )}

      <div className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.7 }}>
        / {String(index + 1).padStart(2, '0')}
      </div>
      <h3 className="display" style={{ fontSize: 'clamp(28px, 3vw, 44px)', marginTop: 8 }}>{plan.name}</h3>
      <div className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.7, marginTop: 4 }}>
        {plan.tag}
      </div>

      <div style={{ marginTop: 28, paddingBottom: 24, borderBottom: `2px solid ${hover ? plan.text : 'var(--line)'}` }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <span className="display" style={{ fontSize: 'clamp(32px, 4vw, 56px)', lineHeight: 0.9 }}>
            {formatCOP(price)}
          </span>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.7 }}>
            COP / MES
          </span>
        </div>
        {annual && (
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', marginTop: 8, opacity: 0.7 }}>
            FACTURADO ANUAL · AHORRAS {formatCOP((plan.monthly - plan.annual) * 12)}
          </div>
        )}
      </div>

      <ul style={{ listStyle: 'none', marginTop: 24, display: 'grid', gap: 12, flex: 1 }}>
        {plan.perks.map((perk) => (
          <li key={perk} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14 }}>
            <span style={{
              width: 16, height: 16, marginTop: 3,
              border: `2px solid ${hover ? plan.text : 'var(--line)'}`,
              background: hover ? plan.text : 'transparent',
              flexShrink: 0, position: 'relative',
            }}>
              <span style={{
                position: 'absolute', top: -2, left: 2,
                color: hover ? plan.color : 'transparent',
                fontFamily: "'Archivo Black', sans-serif", fontSize: 14, lineHeight: 1,
              }}>✓</span>
            </span>
            <span style={{ lineHeight: 1.4 }}>{perk}</span>
          </li>
        ))}
        {plan.excluded.map((perk) => (
          <li key={perk} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14, opacity: 0.4, textDecoration: 'line-through' }}>
            <span style={{ width: 16, height: 16, marginTop: 3, border: '2px solid currentColor', flexShrink: 0 }} />
            <span style={{ lineHeight: 1.4 }}>{perk}</span>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 28 }}>
        <BrutalButton
          variant={plan.highlight ? 'solid' : 'ghost'}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          ELEGIR {plan.name} <Arrow />
        </BrutalButton>
      </div>
    </div>
  );
}

export function Plans() {
  const [annual, setAnnual] = useState(false);
  const [ref, visible] = useInView();

  return (
    <section id="planes" style={{ padding: 'clamp(64px, 8vw, 120px) 0', background: 'var(--bg)' }}>
      <div className="container">
        <SectionHead
          number="02 / PLANES"
          kicker="MEMBRESÍAS MENSUALES"
          title={<>Sin contratos. Sin trampa. <span style={{ color: 'var(--hot)' }}>Sin excusas.</span></>}
          lead="Tres planes. Cancela cuando quieras. Cambia de plan cuando quieras. El precio que ves es el precio que pagas — IVA incluido."
        />

        {/* Toggle */}
        <div style={{ display: 'inline-flex', border: 'var(--border-thick) solid var(--line)', marginBottom: 48 }}>
          {[['MENSUAL', false], ['ANUAL · −17%', true]].map(([label, val]) => (
            <button key={label} onClick={() => setAnnual(val)} style={{
              padding: 'clamp(12px, 2vw, 16px) clamp(16px, 2vw, 28px)',
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 'clamp(11px, 1.5vw, 14px)', letterSpacing: '0.04em', textTransform: 'uppercase',
              background: annual === val ? 'var(--fg)' : 'transparent',
              color: annual === val ? 'var(--bg)' : 'var(--fg)',
              borderRight: val === false ? 'var(--border-thick) solid var(--line)' : 'none',
              transition: 'background 0.15s, color 0.15s',
            }}>{label}</button>
          ))}
        </div>

        <div ref={ref} style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          border: 'var(--border-thick) solid var(--line)',
          opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease',
        }} className="plans-grid">
          {PLANS.map((p, i) => (
            <PlanCard key={p.id} plan={p} annual={annual} index={i} last={i === PLANS.length - 1} />
          ))}
        </div>

        <div style={{ marginTop: 32, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <Tag color="var(--accent)">✓ SIN MATRÍCULA</Tag>
          <Tag color="var(--accent)">✓ CONGELACIÓN HASTA 30 DÍAS</Tag>
          <Tag color="var(--accent)">✓ INVITADO 1×MES</Tag>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--muted)', textTransform: 'uppercase' }}>
            * Grupos +5 personas: descuentos especiales.
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .plans-grid { grid-template-columns: 1fr !important; }
          .plans-grid > div { border-right: none !important; border-bottom: var(--border-thick) solid var(--line); }
          .plans-grid > div:last-child { border-bottom: none !important; }
        }
      `}</style>
    </section>
  );
}

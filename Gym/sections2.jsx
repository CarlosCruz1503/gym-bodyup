// More sections — plans, schedule, coaches, location, FAQ, footer
const { useState: useS2, useMemo: useM2 } = React;

/* ============ PLANES ============ */
const PLANS = [
  {
    id: "essential",
    name: "ESSENTIAL",
    tag: "Para empezar",
    monthly: 89000,
    annual: 74000,
    color: "var(--bg)",
    text: "var(--fg)",
    perks: [
      "Acceso a sala de pesas y cardio",
      "2 disciplinas grupales / semana",
      "Acceso 06:00 — 22:00",
      "Casilleros diarios",
      "App con seguimiento básico",
    ],
    excluded: ["Personalizado 1 a 1", "Sparring boxeo"],
  },
  {
    id: "athlete",
    name: "ATHLETE",
    tag: "El más popular",
    monthly: 149000,
    annual: 124000,
    color: "var(--accent)",
    text: "#0a0a0a",
    highlight: true,
    perks: [
      "TODO lo del plan Essential",
      "Disciplinas grupales ilimitadas",
      "Acceso 24/7 + entrada con QR",
      "1 sesión personalizada / mes",
      "Evaluación InBody trimestral",
      "Invita a un amigo 2 veces / mes",
    ],
    excluded: [],
  },
  {
    id: "elite",
    name: "ELITE",
    tag: "Resultados a la medida",
    monthly: 289000,
    annual: 244000,
    color: "var(--hot)",
    text: "#fff",
    perks: [
      "TODO lo del plan Athlete",
      "4 sesiones personalizadas / mes",
      "Plan nutricional con nutricionista",
      "Seguimiento WhatsApp 7 días",
      "Recuperación: sauna + masaje 1×mes",
      "Casillero anual asignado",
    ],
    excluded: [],
  },
];

function formatCOP(n) {
  return "$" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function Plans() {
  const [annual, setAnnual] = useS2(false);
  return (
    <section id="planes" style={{ padding: "120px 0", background: "var(--bg)" }}>
      <div className="container">
        <SectionHead
          number="02 / PLANES"
          kicker="MEMBRESÍAS MENSUALES"
          title={<>Sin contratos. Sin trampa. <span style={{ color: "var(--hot)" }}>Sin excusas.</span></>}
          lead="Tres planes. Cancela cuando quieras. Cambia de plan cuando quieras. El precio que ves es el precio que pagas — IVA incluido."
        />

        {/* Toggle */}
        <div style={{
          display: "inline-flex",
          border: "var(--border-thick) solid var(--line)",
          marginBottom: 48,
          position: "relative",
        }}>
          {[
            ["MENSUAL", false],
            ["ANUAL · −17%", true],
          ].map(([label, val]) => (
            <button
              key={label}
              onClick={() => setAnnual(val)}
              style={{
                padding: "16px 28px",
                fontFamily: "'Archivo Black', sans-serif",
                fontSize: 14,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                background: annual === val ? "var(--fg)" : "transparent",
                color: annual === val ? "var(--bg)" : "var(--fg)",
                borderRight: val === false ? "var(--border-thick) solid var(--line)" : "none",
                cursor: "pointer",
                transition: "background 0.15s, color 0.15s",
              }}
            >{label}</button>
          ))}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 0,
          border: "var(--border-thick) solid var(--line)",
        }} className="plans-grid">
          {PLANS.map((p, i) => <PlanCard key={p.id} plan={p} annual={annual} index={i} last={i === PLANS.length - 1} />)}
        </div>

        <div style={{ marginTop: 32, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <Tag color="var(--accent)">✓ SIN MATRÍCULA</Tag>
          <Tag color="var(--accent)">✓ CONGELACIÓN DE PLAN HASTA 30 DÍAS</Tag>
          <Tag color="var(--accent)">✓ INVITADO 1×MES</Tag>
          <span className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--muted)", textTransform: "uppercase" }}>
            * Empresas y grupos +5 personas: descuentos especiales.
          </span>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .plans-grid { grid-template-columns: 1fr !important; }
          .plans-grid > div { border-right: none !important; border-bottom: var(--border-thick) solid var(--line); }
          .plans-grid > div:last-child { border-bottom: none !important; }
        }
      `}</style>
    </section>
  );
}

function PlanCard({ plan, annual, index, last }) {
  const [hover, setHover] = useS2(false);
  const price = annual ? plan.annual : plan.monthly;
  const isHighlight = plan.highlight;
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? plan.color : "var(--bg)",
        color: hover ? plan.text : "var(--fg)",
        padding: "40px 32px",
        borderRight: !last ? "var(--border-thick) solid var(--line)" : "none",
        position: "relative",
        transition: "background 0.18s, color 0.18s",
        display: "flex",
        flexDirection: "column",
        minHeight: 580,
      }}
    >
      {isHighlight && (
        <div style={{
          position: "absolute",
          top: -2, right: -2,
          background: "var(--hot)",
          color: "#fff",
          border: "var(--border-thick) solid var(--line)",
          padding: "6px 12px",
          fontFamily: "'Archivo Black', sans-serif",
          fontSize: 11,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}>★ MÁS ELEGIDO</div>
      )}
      <div className="mono" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.7 }}>
        / {String(index + 1).padStart(2, "0")}
      </div>
      <h3 className="display" style={{ fontSize: 44, marginTop: 8 }}>{plan.name}</h3>
      <div className="mono" style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.7, marginTop: 4 }}>
        {plan.tag}
      </div>

      <div style={{ marginTop: 28, paddingBottom: 24, borderBottom: `2px solid ${hover ? plan.text : "var(--line)"}` }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span className="display" style={{ fontSize: 56, lineHeight: 0.9 }}>{formatCOP(price)}</span>
          <span className="mono" style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7 }}>COP / MES</span>
        </div>
        {annual && (
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", marginTop: 8, opacity: 0.7 }}>
            FACTURADO ANUAL · AHORRAS {formatCOP((plan.monthly - plan.annual) * 12)}
          </div>
        )}
      </div>

      <ul style={{ listStyle: "none", marginTop: 24, display: "grid", gap: 12, flex: 1 }}>
        {plan.perks.map(perk => (
          <li key={perk} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14 }}>
            <span style={{
              width: 16, height: 16, marginTop: 3,
              border: `2px solid ${hover ? plan.text : "var(--line)"}`,
              background: hover ? plan.text : "transparent",
              flexShrink: 0,
              position: "relative",
            }}>
              <span style={{
                position: "absolute", top: -2, left: 2,
                color: hover ? plan.color : "transparent",
                fontFamily: "'Archivo Black', sans-serif",
                fontSize: 14,
                lineHeight: 1,
              }}>✓</span>
            </span>
            <span style={{ lineHeight: 1.4 }}>{perk}</span>
          </li>
        ))}
        {plan.excluded.map(perk => (
          <li key={perk} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14, opacity: 0.4, textDecoration: "line-through" }}>
            <span style={{ width: 16, height: 16, marginTop: 3, border: `2px solid currentColor`, flexShrink: 0 }}></span>
            <span style={{ lineHeight: 1.4 }}>{perk}</span>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 28 }}>
        <BrutalButton
          variant={isHighlight ? "solid" : "ghost"}
          style={{ width: "100%", justifyContent: "center" }}
        >
          ELEGIR {plan.name} <Arrow />
        </BrutalButton>
      </div>
    </div>
  );
}

/* ============ HORARIOS ============ */
const SCHEDULE = [
  { day: "LUN", classes: [
    { time: "06:00", name: "BOXEO FUNDAMENTOS", coach: "C. Rojas", spots: 4, type: "boxeo" },
    { time: "07:30", name: "FUERZA 360", coach: "M. Téllez", spots: 8, type: "personalizado" },
    { time: "12:00", name: "ZUMBA EXPRESS", coach: "L. Mora", spots: 12, type: "zumba" },
    { time: "18:00", name: "TAEKWONDO INTERMEDIO", coach: "K. Park", spots: 2, type: "taekwondo" },
    { time: "19:30", name: "BOXEO SPARRING", coach: "C. Rojas", spots: 0, type: "boxeo" },
  ]},
  { day: "MAR", classes: [
    { time: "06:30", name: "ZUMBA CARDIO", coach: "L. Mora", spots: 6, type: "zumba" },
    { time: "12:30", name: "PERSONALIZADO 1A1", coach: "Variable", spots: 3, type: "personalizado" },
    { time: "18:00", name: "BOXEO TÉCNICA", coach: "D. Salinas", spots: 5, type: "boxeo" },
    { time: "19:30", name: "TAEKWONDO AVANZADO", coach: "K. Park", spots: 1, type: "taekwondo" },
  ]},
  { day: "MIÉ", classes: [
    { time: "06:00", name: "BOXEO FUNDAMENTOS", coach: "C. Rojas", spots: 7, type: "boxeo" },
    { time: "07:00", name: "ZUMBA RITMOS", coach: "L. Mora", spots: 10, type: "zumba" },
    { time: "18:00", name: "FUERZA 360", coach: "M. Téllez", spots: 4, type: "personalizado" },
    { time: "19:30", name: "TAEKWONDO INICIAL", coach: "K. Park", spots: 8, type: "taekwondo" },
  ]},
  { day: "JUE", classes: [
    { time: "06:30", name: "BOXEO CARDIO", coach: "D. Salinas", spots: 9, type: "boxeo" },
    { time: "12:00", name: "ZUMBA EXPRESS", coach: "L. Mora", spots: 11, type: "zumba" },
    { time: "18:30", name: "TAEKWONDO INTERMEDIO", coach: "K. Park", spots: 3, type: "taekwondo" },
    { time: "20:00", name: "BOXEO SPARRING", coach: "C. Rojas", spots: 0, type: "boxeo" },
  ]},
  { day: "VIE", classes: [
    { time: "06:00", name: "FUERZA 360", coach: "M. Téllez", spots: 5, type: "personalizado" },
    { time: "12:00", name: "ZUMBA CARDIO", coach: "L. Mora", spots: 14, type: "zumba" },
    { time: "18:00", name: "BOXEO TÉCNICA", coach: "C. Rojas", spots: 6, type: "boxeo" },
    { time: "19:30", name: "TAEKWONDO LIBRE", coach: "K. Park", spots: 4, type: "taekwondo" },
  ]},
  { day: "SÁB", classes: [
    { time: "08:00", name: "BOXEO OPEN MAT", coach: "Equipo", spots: 12, type: "boxeo" },
    { time: "10:00", name: "ZUMBA PARTY", coach: "L. Mora", spots: 18, type: "zumba" },
    { time: "11:30", name: "TAEKWONDO FAMILIAR", coach: "K. Park", spots: 10, type: "taekwondo" },
  ]},
  { day: "DOM", classes: [
    { time: "09:00", name: "MOVILIDAD + RECUPERACIÓN", coach: "M. Téllez", spots: 8, type: "personalizado" },
    { time: "10:30", name: "ZUMBA WAKE UP", coach: "L. Mora", spots: 16, type: "zumba" },
  ]},
];

const TYPE_COLORS = {
  boxeo: "var(--hot)",
  zumba: "var(--accent)",
  taekwondo: "var(--fg)",
  personalizado: "var(--accent)",
};

function Schedule() {
  const [filter, setFilter] = useS2("all");
  const types = [
    ["all", "TODAS", "var(--fg)"],
    ["boxeo", "BOXEO", "var(--hot)"],
    ["zumba", "ZUMBA", "var(--accent)"],
    ["taekwondo", "TAEKWONDO", "var(--fg)"],
    ["personalizado", "PERSONAL.", "var(--accent)"],
  ];
  return (
    <section id="horarios" style={{ padding: "120px 0", borderTop: "var(--border-thick) solid var(--line)" }}>
      <div className="container">
        <SectionHead
          number="03 / AGENDA"
          kicker="HORARIO DE CLASES"
          title={<>La semana <span style={{ background: "var(--accent)", color: "#0a0a0a", padding: "0 0.1em" }}>completa.</span></>}
          lead="Reserva tu cupo desde la app. Los rojos están llenos — entra a lista de espera. Cancelación gratis hasta 2 horas antes."
        />

        {/* filter */}
        <div style={{ display: "flex", gap: 0, marginBottom: 24, flexWrap: "wrap", border: "2px solid var(--line)", width: "fit-content" }}>
          {types.map(([id, label, color], i) => {
            const isActive = filter === id;
            return (
              <button key={id} onClick={() => setFilter(id)}
                style={{
                  padding: "10px 16px",
                  background: isActive ? color : "transparent",
                  color: isActive ? (color === "var(--fg)" ? "var(--bg)" : "#0a0a0a") : "var(--fg)",
                  borderRight: i < types.length - 1 ? "2px solid var(--line)" : "none",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                }}>{label}</button>
            );
          })}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
          border: "var(--border-thick) solid var(--line)",
          overflowX: "auto",
        }} className="sched-grid">
          {SCHEDULE.map((d, di) => (
            <div key={d.day} style={{
              borderRight: di < SCHEDULE.length - 1 ? "2px solid var(--line)" : "none",
              minWidth: 140,
            }}>
              <div style={{
                padding: "14px 12px",
                background: "var(--fg)",
                color: "var(--bg)",
                fontFamily: "'Archivo Black', sans-serif",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                fontSize: 18,
                borderBottom: "2px solid var(--line)",
                textAlign: "center",
              }}>{d.day}</div>
              <div>
                {d.classes.map((c, ci) => {
                  const dimmed = filter !== "all" && c.type !== filter;
                  const full = c.spots === 0;
                  return (
                    <div key={ci} style={{
                      padding: "12px 12px",
                      borderBottom: ci < d.classes.length - 1 ? "2px dashed var(--line)" : "none",
                      opacity: dimmed ? 0.18 : 1,
                      transition: "opacity 0.15s",
                      cursor: full ? "not-allowed" : "pointer",
                      position: "relative",
                    }}
                      onMouseEnter={(e) => { if (!dimmed && !full) e.currentTarget.style.background = TYPE_COLORS[c.type]; if (!dimmed && !full) e.currentTarget.style.color = c.type === "taekwondo" ? "var(--bg)" : "#0a0a0a"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--fg)"; }}
                    >
                      <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", fontWeight: 700 }}>{c.time}</div>
                      <div style={{ fontWeight: 600, fontSize: 13, marginTop: 4, lineHeight: 1.25 }}>{c.name}</div>
                      <div className="mono" style={{ fontSize: 10, letterSpacing: "0.08em", marginTop: 6, opacity: 0.7 }}>
                        {c.coach}
                      </div>
                      <div style={{
                        position: "absolute", top: 10, right: 10,
                        display: "flex", alignItems: "center", gap: 4,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 10,
                        color: full ? "var(--hot)" : c.spots < 3 ? "var(--hot)" : "currentColor",
                        fontWeight: 700,
                      }}>
                        {full ? "LLENO" : `${c.spots} ●`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .sched-grid { display: flex !important; flex-direction: row; overflow-x: auto; }
          .sched-grid > div { min-width: 200px; flex: 0 0 auto; }
        }
      `}</style>
    </section>
  );
}

/* ============ COACHES ============ */
const COACHES = [
  { name: "Carolina Rojas", role: "HEAD COACH · BOXEO", years: 12, badges: ["EX-SELECCIÓN COL", "LIC. WBC"], color: "var(--hot)" },
  { name: "Kim Park", role: "MAESTRO · TAEKWONDO", years: 18, badges: ["6° DAN WT", "JUEZ INT."], color: "var(--fg)" },
  { name: "Laura Mora", role: "LEAD · ZUMBA / CARDIO", years: 9, badges: ["ZIN™ CERT.", "AFAA"], color: "var(--accent)" },
  { name: "Manuel Téllez", role: "S&C · PERSONALIZADO", years: 14, badges: ["NSCA-CSCS", "NUTRICIÓN UN"], color: "var(--accent)" },
  { name: "Diego Salinas", role: "COACH · BOXEO", years: 7, badges: ["AMATEUR PRO", "MITTS"], color: "var(--hot)" },
  { name: "Sara Ng.", role: "COACH · MOVILIDAD", years: 6, badges: ["FRC", "FUNCT. R."], color: "var(--accent)" },
];

function Coaches() {
  return (
    <section id="coaches" style={{ padding: "120px 0", background: "var(--bg)" }}>
      <div className="container">
        <SectionHead
          number="04 / EQUIPO"
          kicker="COACHES Y MAESTROS"
          title={<>La gente que <span style={{ color: "var(--hot)" }}>te empuja.</span></>}
          lead="Coaches certificados, atletas activos, profesionales que llevan años haciendo lo suyo. Sin influencers de fin de semana."
        />
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          border: "var(--border-thick) solid var(--line)",
        }} className="coach-grid">
          {COACHES.map((c, i) => (
            <CoachCard key={c.name} coach={c} index={i} />
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .coach-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .coach-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function CoachCard({ coach, index }) {
  const [hover, setHover] = useS2(false);
  const row = Math.floor(index / 3);
  const col = index % 3;
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRight: col < 2 ? "2px solid var(--line)" : "none",
        borderBottom: row === 0 ? "2px solid var(--line)" : "none",
        background: hover ? coach.color : "transparent",
        color: hover ? (coach.color === "var(--fg)" ? "var(--bg)" : "#0a0a0a") : "var(--fg)",
        transition: "background 0.18s, color 0.18s",
        display: "grid",
        gridTemplateColumns: "1fr",
        position: "relative",
      }}
    >
      <Placeholder label={coach.name.toUpperCase()} aspect="4/5" tone={hover ? "light" : "dark"} style={{ border: "none", borderBottom: "2px solid var(--line)" }} />
      <div style={{ padding: "20px 22px" }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", opacity: 0.7 }}>{coach.role}</div>
        <h3 className="display" style={{ fontSize: 26, marginTop: 6 }}>{coach.name}</h3>
        <div style={{ display: "flex", gap: 6, marginTop: 14, flexWrap: "wrap" }}>
          {coach.badges.map(b => (
            <span key={b} className="mono" style={{
              fontSize: 9, letterSpacing: "0.1em",
              padding: "3px 6px",
              border: `2px solid ${hover ? (coach.color === "var(--fg)" ? "var(--bg)" : "#0a0a0a") : "var(--line)"}`,
              fontWeight: 700,
            }}>{b}</span>
          ))}
        </div>
      </div>
      <div style={{
        position: "absolute",
        top: 16, right: 16,
        background: hover ? "var(--bg)" : coach.color,
        color: hover ? "var(--fg)" : (coach.color === "var(--fg)" ? "var(--bg)" : "#0a0a0a"),
        border: "2px solid var(--line)",
        padding: "6px 10px",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 14,
      }}>
        {coach.years} AÑOS
      </div>
    </div>
  );
}

/* ============ LOCATION / CONTACT ============ */
function Location() {
  return (
    <section id="contacto" style={{ padding: "120px 0", borderTop: "var(--border-thick) solid var(--line)" }}>
      <div className="container">
        <SectionHead
          number="05 / DÓNDE"
          kicker="UBICACIÓN Y CONTACTO"
          title={<>Pasa por la <span style={{ background: "var(--accent)", color: "#0a0a0a", padding: "0 0.1em" }}>jaula.</span></>}
          lead="Dos sedes. Una vibra. Reserva tu día de prueba o pásate sin avisar — la primera clase corre por nuestra cuenta."
        />
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          border: "var(--border-thick) solid var(--line)",
        }} className="loc-grid">
          <div style={{
            position: "relative",
            minHeight: 520,
            background: "var(--card)",
            borderRight: "var(--border-thick) solid var(--line)",
            overflow: "hidden",
          }}>
            {/* Stylized map */}
            <svg viewBox="0 0 600 520" style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}>
              <defs>
                <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--muted)" strokeWidth="0.5" opacity="0.5" />
                </pattern>
              </defs>
              <rect width="600" height="520" fill="url(#g)" />
              {/* roads */}
              <path d="M0,180 L600,160" stroke="var(--fg)" strokeWidth="6" opacity="0.5" />
              <path d="M0,340 L600,360" stroke="var(--fg)" strokeWidth="6" opacity="0.5" />
              <path d="M180,0 L200,520" stroke="var(--fg)" strokeWidth="6" opacity="0.5" />
              <path d="M420,0 L400,520" stroke="var(--fg)" strokeWidth="6" opacity="0.5" />
              <path d="M0,260 L600,260" stroke="var(--fg)" strokeWidth="3" opacity="0.3" strokeDasharray="8 8" />
              {/* pin */}
              <g transform="translate(300, 240)">
                <rect x="-30" y="-30" width="60" height="60" fill="var(--accent)" stroke="var(--line)" strokeWidth="4" />
                <text x="0" y="6" textAnchor="middle" fontFamily="Archivo Black" fontSize="22" fill="#0a0a0a">B</text>
                <line x1="0" y1="30" x2="0" y2="60" stroke="var(--line)" strokeWidth="4" />
                <circle cx="0" cy="64" r="4" fill="var(--line)" />
              </g>
            </svg>
            <div style={{
              position: "absolute", top: 20, left: 20,
              background: "var(--bg)", border: "2px solid var(--line)",
              padding: "10px 14px",
              display: "flex", gap: 10, alignItems: "center",
            }}>
              <div style={{ width: 10, height: 10, background: "var(--accent)" }}></div>
              <span className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700 }}>SEDE CHAPINERO</span>
            </div>
          </div>
          <div style={{ padding: "40px 36px" }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.18em", color: "var(--muted)" }}>SEDE PRINCIPAL</div>
            <h3 className="display" style={{ fontSize: 36, marginTop: 8 }}>CHAPINERO</h3>
            <p style={{ marginTop: 12, color: "var(--muted)" }}>Cra. 13 #63-45, Chapinero · Bogotá</p>
            <div style={{ display: "grid", gap: 14, marginTop: 28 }}>
              {[
                ["HORARIO", "L–V 05:00–23:00 · S–D 07:00–20:00"],
                ["TELÉFONO", "+57 312 555 0144"],
                ["EMAIL", "hola@bodyup.gym"],
                ["WHATSAPP", "+57 312 555 0144"],
              ].map(([k, v]) => (
                <div key={k} style={{ borderTop: "2px solid var(--line)", paddingTop: 10 }}>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--muted)" }}>{k}</div>
                  <div style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
              <BrutalButton variant="primary" style={{ justifyContent: "center" }}>RESERVAR PRUEBA GRATIS <Arrow /></BrutalButton>
              <BrutalButton variant="ghost" style={{ justifyContent: "center" }}>VER OTRA SEDE — USAQUÉN</BrutalButton>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .loc-grid { grid-template-columns: 1fr !important; }
          .loc-grid > div:first-child { border-right: none !important; border-bottom: var(--border-thick) solid var(--line); }
        }
      `}</style>
    </section>
  );
}

/* ============ FAQ ============ */
const FAQ_ITEMS = [
  { q: "¿Hay contrato de permanencia?", a: "No. Todos nuestros planes son mes a mes — el anual te da el descuento pero puedes cancelar y se te reembolsa lo no usado. Sin letra pequeña." },
  { q: "¿Qué pasa si no he hecho ejercicio en años?", a: "Bienvenido al club. La primera clase es gratis y nuestro coach te ubica según tu nivel real, no según el que crees tener. Sin juicios." },
  { q: "¿Necesito traer mi propio equipo?", a: "Para boxeo, las vendas y guantes los puedes alquilar o comprar acá. Para taekwondo, el dobok lo conseguimos al inscribirte. Para zumba y personalizado, solo tu ropa y tu actitud." },
  { q: "¿Puedo congelar mi plan si viajo?", a: "Sí. Hasta 30 días al año sin costo. Solo nos avisas por la app o WhatsApp con 48 horas de anticipación." },
  { q: "¿Tienen plan corporativo?", a: "Sí. Empresas con 5+ personas tienen descuentos progresivos y facturación unificada. Escríbenos a empresas@bodyup.gym." },
  { q: "¿Las clases tienen cupo?", a: "Sí, máximo 16 personas por clase grupal para que el coach realmente te vea. Las reservas se abren 7 días antes desde la app." },
];

function FAQ() {
  const [open, setOpen] = useS2(0);
  return (
    <section id="faq" style={{ padding: "120px 0", background: "var(--bg)" }}>
      <div className="container">
        <SectionHead
          number="06 / DUDAS"
          kicker="PREGUNTAS FRECUENTES"
          title={<>Lo que <span style={{ color: "var(--accent)" }}>todos preguntan.</span></>}
          lead="¿Algo más? Escríbenos por WhatsApp — respondemos en menos de 10 minutos en horario laboral."
        />
        <div style={{ border: "var(--border-thick) solid var(--line)" }}>
          {FAQ_ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderBottom: i < FAQ_ITEMS.length - 1 ? "2px solid var(--line)" : "none" }}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "26px 28px",
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    background: isOpen ? "var(--accent)" : "transparent",
                    color: isOpen ? "#0a0a0a" : "var(--fg)",
                    transition: "background 0.15s, color 0.15s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => { if (!isOpen) e.currentTarget.style.background = "var(--card)"; }}
                  onMouseLeave={(e) => { if (!isOpen) e.currentTarget.style.background = "transparent"; }}
                >
                  <span className="mono" style={{ fontSize: 14, fontWeight: 700, minWidth: 36 }}>/{String(i + 1).padStart(2, "0")}</span>
                  <span className="display" style={{ fontSize: "clamp(20px, 2.6vw, 28px)", flex: 1, letterSpacing: "-0.01em" }}>{it.q}</span>
                  <span style={{
                    width: 36, height: 36,
                    border: "2px solid currentColor",
                    display: "grid", placeItems: "center",
                    fontFamily: "'Archivo Black', sans-serif",
                    fontSize: 22,
                    transform: isOpen ? "rotate(45deg)" : "rotate(0)",
                    transition: "transform 0.2s",
                  }}>+</span>
                </button>
                {isOpen && (
                  <div style={{ padding: "0 28px 28px 84px", fontSize: 17, color: "var(--muted)", lineHeight: 1.55, maxWidth: 820 }}>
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

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer style={{ background: "var(--fg)", color: "var(--bg)", borderTop: "var(--border-thick) solid var(--line)" }}>
      <div className="container" style={{ padding: "80px 32px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 48, height: 48, background: "var(--accent)",
                border: "3px solid var(--bg)",
                display: "grid", placeItems: "center",
                fontFamily: "'Archivo Black', sans-serif", color: "#0a0a0a", fontSize: 24,
              }}>B</div>
              <span className="display" style={{ fontSize: 32 }}>BODY UP</span>
            </div>
            <p style={{ marginTop: 20, maxWidth: 360, fontSize: 15, opacity: 0.7 }}>
              Gimnasio brutal. Coaches reales. Resultados verificables. Desde 2018 en Bogotá.
            </p>
          </div>
          {[
            ["DISCIPLINAS", ["Boxeo", "Zumba", "Taekwondo", "Personalizado"]],
            ["EMPRESA", ["Sobre nosotros", "Coaches", "Sedes", "Prensa"]],
            ["LEGAL", ["Términos", "Privacidad", "Reglamento", "PQR"]],
          ].map(([title, items]) => (
            <div key={title}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: "0.18em", opacity: 0.6 }}>{title}</div>
              <ul style={{ listStyle: "none", marginTop: 16, display: "grid", gap: 10 }}>
                {items.map(i => <li key={i} style={{ fontSize: 15 }}><a href="#" style={{ borderBottom: "1px solid transparent" }}>{i}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 64, paddingTop: 24, borderTop: "2px solid var(--bg)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: "0.16em", opacity: 0.6, textTransform: "uppercase" }}>© 2026 BODY UP · BOGOTÁ, COL · NIT 901.XXX.XXX-X</span>
          <div style={{ display: "flex", gap: 8 }}>
            {["IG", "TT", "YT", "WA"].map(s => (
              <a key={s} href="#" style={{
                width: 36, height: 36,
                border: "2px solid var(--bg)",
                display: "grid", placeItems: "center",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: 11,
              }}>{s}</a>
            ))}
          </div>
        </div>
      </div>
      <div style={{
        background: "var(--accent)",
        color: "#0a0a0a",
        padding: "16px 0",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}>
        <div className="display" style={{
          fontSize: 80,
          letterSpacing: "-0.01em",
          textAlign: "center",
          lineHeight: 1,
        }}>
          BODY UP · BODY UP · BODY UP · BODY UP
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </footer>
  );
}

Object.assign(window, { Plans, Schedule, Coaches, Location, FAQ, Footer });

// Sections for BODY UP landing
const { useState: useStateS, useEffect: useEffectS, useMemo: useMemoS } = React;

/* ============ NAV ============ */
function Nav({ theme, setTheme }) {
  const [scrolled, setScrolled] = useStateS(false);
  useEffectS(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <header style={{
      position: "sticky",
      top: 0,
      zIndex: 50,
      background: "var(--bg)",
      borderBottom: "var(--border-thick) solid var(--line)",
      transition: "padding 0.15s",
    }}>
      <div className="container" style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: scrolled ? "14px 32px" : "20px 32px",
        gap: 24,
      }}>
        <a href="#hero" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, background: "var(--accent)",
            border: "2px solid var(--line)",
            display: "grid", placeItems: "center",
            fontFamily: "'Archivo Black', sans-serif", color: "#0a0a0a", fontSize: 18,
          }}>B</div>
          <span className="display" style={{ fontSize: 22 }}>BODY UP</span>
        </a>
        <nav style={{ display: "flex", gap: 28, alignItems: "center" }} className="desktop-nav">
          {[
            ["Disciplinas", "actividades"],
            ["Planes", "planes"],
            ["Horarios", "horarios"],
            ["Coaches", "coaches"],
            ["Contacto", "contacto"],
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} className="mono" style={{
              fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase",
              borderBottom: "2px solid transparent",
              paddingBottom: 2,
              transition: "border-color 0.15s",
            }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--accent)"}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = "transparent"}
            >{label}</a>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Cambiar tema"
            style={{
              width: 40, height: 40, border: "2px solid var(--line)",
              display: "grid", placeItems: "center",
              background: "var(--bg)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
            }}
          >{theme === "dark" ? "☀" : "☾"}</button>
          <BrutalButton variant="primary" style={{ padding: "12px 18px", fontSize: 12 }}>
            EMPIEZA HOY <Arrow size={14} />
          </BrutalButton>
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) { .desktop-nav { display: none !important; } }
      `}</style>
    </header>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <section id="hero" style={{ position: "relative", overflow: "hidden" }}>
      <div className="container" style={{ padding: "56px 32px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40, alignItems: "end" }} className="hero-grid">
          <div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 24 }}>
              <Tag color="var(--accent)">● ABIERTO 24/7</Tag>
              <Tag color="var(--hot)" style={{ color: "#fff", borderColor: "var(--fg)" }}>NUEVA SEDE — CHAPINERO</Tag>
            </div>
            <h1 className="display" style={{ fontSize: "clamp(72px, 13vw, 220px)" }}>
              SUDA.<br />
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.15em" }}>
                <span>PEGA.</span>
                <span style={{
                  background: "var(--accent)", color: "#0a0a0a",
                  padding: "0 0.12em", border: "var(--border-thick) solid var(--line)",
                  transform: "rotate(-2deg)", display: "inline-block",
                }}>VIVE</span>
              </span>
              <br />
              FUERTE.
            </h1>
            <p style={{
              marginTop: 32, maxWidth: 520, fontSize: 19, lineHeight: 1.5,
              color: "var(--muted)",
            }}>
              Un gimnasio sin filtros para profesionales que entrenan en serio.
              Boxeo, zumba, taekwondo y personalizado bajo un mismo techo.
              Sin contratos eternos. Sin letra pequeña.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 36, flexWrap: "wrap" }}>
              <BrutalButton variant="primary">PRUEBA GRATIS — 3 DÍAS <Arrow /></BrutalButton>
              <BrutalButton variant="ghost">VER PLANES</BrutalButton>
            </div>
            <div style={{
              marginTop: 56,
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
              borderTop: "2px solid var(--line)",
            }}>
              {[
                ["+1.200", "MIEMBROS"],
                ["18", "COACHES"],
                ["60+", "CLASES/SEMANA"],
                ["24/7", "ACCESO"],
              ].map(([n, l]) => (
                <div key={l} style={{ padding: "16px 0", borderRight: "2px solid var(--line)" }}>
                  <div className="display" style={{ fontSize: 32 }}>{n}</div>
                  <div className="label" style={{ marginTop: 4, color: "var(--muted)" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative", paddingBottom: 0 }}>
            <Placeholder label="ATLETA / BOXEO — RETRATO" aspect="3/4" />
            <div style={{
              position: "absolute", bottom: -20, left: -20,
              background: "var(--hot)", color: "#fff",
              border: "var(--border-thick) solid var(--line)",
              padding: "14px 18px",
              transform: "rotate(-3deg)",
            }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: "0.18em" }}>HOY</div>
              <div className="display" style={{ fontSize: 22 }}>BOXEO 18:30</div>
            </div>
            <div style={{
              position: "absolute", top: 20, right: -16,
              background: "var(--bg)", color: "var(--fg)",
              border: "var(--border-thick) solid var(--line)",
              padding: "10px 14px",
              transform: "rotate(2deg)",
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <div style={{ width: 8, height: 8, background: "var(--accent)" }}></div>
              <span className="mono" style={{ fontSize: 11, letterSpacing: "0.14em" }}>EN VIVO · ZUMBA SALÓN 2</span>
            </div>
          </div>
        </div>
        <div style={{ height: 80 }} />
      </div>
      <Ticker items={["BOXEO", "ZUMBA", "TAEKWONDO", "PERSONALIZADO", "FUERZA", "CARDIO", "MOVILIDAD"]} />
      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ============ ACTIVIDADES ============ */
const ACTIVITIES = [
  {
    id: "boxeo",
    name: "BOXEO",
    tagline: "Técnica, fondo y carácter.",
    desc: "Programa de boxeo olímpico con coaches profesionales. Trabajo de footwork, combinaciones, defensa y sparring controlado. Niveles del cero absoluto al amateur.",
    intensity: 4,
    duration: "60 MIN",
    sessions: "12 / SEMANA",
    bullets: ["Calentamiento + cuerda", "Saco pesado y peras", "Sombra y mitts", "Sparring opcional"],
    color: "var(--hot)",
  },
  {
    id: "zumba",
    name: "ZUMBA",
    tagline: "Cardio que no se siente como cardio.",
    desc: "Ritmos latinos, reggaetón, afrobeat y coreografías que queman 600+ kcal por sesión. Energía alta, sin pena, sin juicios. Vamos.",
    intensity: 3,
    duration: "55 MIN",
    sessions: "10 / SEMANA",
    bullets: ["Calentamiento rítmico", "Coreografías guiadas", "Bloques HIIT", "Enfriamiento + stretch"],
    color: "var(--accent)",
  },
  {
    id: "taekwondo",
    name: "TAEKWONDO",
    tagline: "Disciplina coreana. Patadas que truenan.",
    desc: "Arte marcial olímpico. Trabajo de poomsae, técnica de patada, kyorugi y filosofía del control. Programa con grados oficiales WT.",
    intensity: 4,
    duration: "75 MIN",
    sessions: "6 / SEMANA",
    bullets: ["Acondicionamiento marcial", "Técnica de pateo", "Combate puntuable", "Exámenes de grado"],
    color: "var(--fg)",
  },
  {
    id: "personalizado",
    name: "PERSONALIZADO",
    tagline: "Tu coach, tu plan, tu cuerpo.",
    desc: "1 a 1 con coach certificado. Evaluación inicial, plan de entrenamiento, seguimiento nutricional opcional y revisión mensual de métricas.",
    intensity: 5,
    duration: "60–90 MIN",
    sessions: "A LA MEDIDA",
    bullets: ["Evaluación InBody", "Plan periodizado", "Seguimiento WhatsApp", "Métricas mensuales"],
    color: "var(--accent)",
  },
];

function Activities() {
  const [active, setActive] = useStateS("boxeo");
  const a = ACTIVITIES.find(x => x.id === active);
  return (
    <section id="actividades" style={{ padding: "120px 0" }}>
      <div className="container">
        <SectionHead
          number="01 / DISCIPLINAS"
          kicker="QUÉ VAS A ENTRENAR"
          title={<>Cuatro disciplinas.<br/>Un solo nivel: <span style={{ color: "var(--accent)" }}>brutal.</span></>}
          lead="Elige una, combínalas todas. Todas las clases incluidas en cualquier plan. Sin extras escondidos."
        />
        {/* Tabs */}
        <div style={{
          display: "flex",
          borderTop: "var(--border-thick) solid var(--line)",
          borderBottom: "var(--border-thick) solid var(--line)",
          marginBottom: 0,
          overflowX: "auto",
        }}>
          {ACTIVITIES.map((act, i) => {
            const isActive = act.id === active;
            return (
              <button
                key={act.id}
                onClick={() => setActive(act.id)}
                style={{
                  flex: "1 0 auto",
                  padding: "26px 28px",
                  background: isActive ? act.color : "transparent",
                  color: isActive ? (act.color === "var(--fg)" ? "var(--bg)" : "#0a0a0a") : "var(--fg)",
                  borderRight: i < ACTIVITIES.length - 1 ? "var(--border-thick) solid var(--line)" : "none",
                  fontFamily: "'Archivo Black', sans-serif",
                  fontSize: 24,
                  textAlign: "left",
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  minWidth: 220,
                  transition: "background 0.15s, color 0.15s",
                }}
              >
                <span>{String(i + 1).padStart(2, "0")}<span style={{ opacity: 0.5, margin: "0 10px" }}>·</span>{act.name}</span>
                {isActive && <span style={{ fontSize: 18 }}>▶</span>}
              </button>
            );
          })}
        </div>
        {/* Content */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          borderBottom: "var(--border-thick) solid var(--line)",
        }} className="act-grid">
          <div style={{ padding: "48px 40px", borderRight: "var(--border-thick) solid var(--line)" }}>
            <div className="mono" style={{ color: "var(--muted)", fontSize: 12, letterSpacing: "0.14em" }}>
              {a.tagline}
            </div>
            <h3 className="display" style={{ fontSize: "clamp(48px, 6vw, 88px)", marginTop: 12 }}>{a.name}</h3>
            <p style={{ marginTop: 20, fontSize: 17, color: "var(--muted)", lineHeight: 1.55, maxWidth: 480 }}>
              {a.desc}
            </p>
            {/* meta row */}
            <div style={{
              marginTop: 32,
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
              border: "2px solid var(--line)",
            }}>
              <div style={{ padding: 16, borderRight: "2px solid var(--line)" }}>
                <div className="label" style={{ color: "var(--muted)" }}>DURACIÓN</div>
                <div className="display" style={{ fontSize: 22, marginTop: 6 }}>{a.duration}</div>
              </div>
              <div style={{ padding: 16, borderRight: "2px solid var(--line)" }}>
                <div className="label" style={{ color: "var(--muted)" }}>FRECUENCIA</div>
                <div className="display" style={{ fontSize: 22, marginTop: 6 }}>{a.sessions}</div>
              </div>
              <div style={{ padding: 16 }}>
                <div className="label" style={{ color: "var(--muted)" }}>INTENSIDAD</div>
                <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <div key={n} style={{
                      width: 14, height: 22,
                      background: n <= a.intensity ? a.color : "transparent",
                      border: "2px solid var(--line)",
                    }}></div>
                  ))}
                </div>
              </div>
            </div>
            <ul style={{ marginTop: 28, listStyle: "none", display: "grid", gap: 10 }}>
              {a.bullets.map(b => (
                <li key={b} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 12, height: 12, background: a.color, border: "2px solid var(--line)" }}></span>
                  <span className="mono" style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>{b}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 36 }}>
              <BrutalButton variant="solid">RESERVA CLASE <Arrow /></BrutalButton>
            </div>
          </div>
          <div style={{ position: "relative", minHeight: 480 }}>
            <Placeholder label={`${a.name} — ACCIÓN`} aspect="auto" style={{ position: "absolute", inset: 0, aspectRatio: "auto", height: "100%", border: "none" }} />
            <div style={{
              position: "absolute", top: 24, left: 24,
              background: a.color,
              color: a.color === "var(--fg)" ? "var(--bg)" : "#0a0a0a",
              border: "var(--border-thick) solid var(--line)",
              padding: "8px 12px",
            }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: "0.16em", fontWeight: 700 }}>
                /{String(ACTIVITIES.findIndex(x => x.id === a.id) + 1).padStart(2, "0")} {a.name}
              </span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) {
          .act-grid { grid-template-columns: 1fr !important; }
          .act-grid > div:first-child { border-right: none !important; border-bottom: var(--border-thick) solid var(--line); }
        }
      `}</style>
    </section>
  );
}

Object.assign(window, { Nav, Hero, Activities, ACTIVITIES });

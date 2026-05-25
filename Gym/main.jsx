// App entry — wires up tweaks (light/dark) and renders sections
const { useState: useAppS, useEffect: useAppE } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const theme = t.theme || "dark";

  useAppE(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const setTheme = (val) => setTweak("theme", val);

  return (
    <div>
      <Nav theme={theme} setTheme={setTheme} />
      <Hero />
      <Activities />
      <Plans />
      <Schedule />
      <Coaches />
      <Location />
      <FAQ />
      <FinalCTA />
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Apariencia">
          <TweakRadio
            label="Tema"
            value={theme}
            onChange={(v) => setTweak("theme", v)}
            options={[
              { value: "dark", label: "Oscuro" },
              { value: "light", label: "Claro" },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

/* Final CTA banner before footer */
function FinalCTA() {
  return (
    <section style={{
      background: "var(--accent)",
      color: "#0a0a0a",
      borderTop: "var(--border-thick) solid var(--line)",
      padding: "120px 0",
      position: "relative",
      overflow: "hidden",
    }}>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1000 }}>
          <div className="mono" style={{ fontSize: 12, letterSpacing: "0.18em", marginBottom: 24 }}>
            / 07 — LISTO?
          </div>
          <h2 className="display" style={{ fontSize: "clamp(64px, 11vw, 180px)", lineHeight: 0.88 }}>
            DEJA DE<br />
            <span style={{ WebkitTextStroke: "3px #0a0a0a", color: "transparent" }}>PENSARLO.</span><br />
            VEN A<br />
            ENTRENAR.
          </h2>
          <div style={{ marginTop: 48, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <BrutalButton variant="solid" style={{ background: "#0a0a0a", color: "var(--accent)", borderColor: "#0a0a0a", fontSize: 18, padding: "22px 36px" }}>
              EMPIEZA CON 3 DÍAS GRATIS <Arrow size={20} />
            </BrutalButton>
            <BrutalButton variant="ghost" style={{ borderColor: "#0a0a0a", color: "#0a0a0a", fontSize: 18, padding: "22px 36px" }}>
              HABLA POR WHATSAPP
            </BrutalButton>
          </div>
        </div>
      </div>
      {/* Decorative diagonal text */}
      <div style={{
        position: "absolute",
        right: -80, top: 40,
        transform: "rotate(8deg)",
        opacity: 0.12,
        pointerEvents: "none",
      }}>
        <div className="display" style={{ fontSize: 240, lineHeight: 0.9 }}>SUDA.</div>
      </div>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

// Shared primitives for BODY UP landing
const { useState, useEffect, useRef, useMemo } = React;

// Diagonal-stripes placeholder with monospace caption
function Placeholder({ label = "IMAGEN", aspect = "1/1", tone = "dark", style = {} }) {
  const stripeColor = tone === "light" ? "rgba(0,0,0,0.10)" : "rgba(244,241,234,0.08)";
  const bg = tone === "light" ? "var(--card)" : "var(--card)";
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: aspect,
        background: `repeating-linear-gradient(45deg, ${bg} 0 14px, ${stripeColor} 14px 15px)`,
        border: "var(--border-thick) solid var(--line)",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "flex-end",
          padding: "16px",
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            background: "var(--fg)",
            color: "var(--bg)",
            padding: "4px 8px",
          }}
        >
          ▢ {label}
        </span>
      </div>
    </div>
  );
}

// Block-style button (brutalist, sharp corners, thick border)
function BrutalButton({ children, variant = "primary", onClick, style = {}, as = "button", href, ...rest }) {
  const base = {
    fontFamily: "'Archivo Black', sans-serif",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    fontSize: 14,
    padding: "18px 28px",
    border: "var(--border-thick) solid var(--line)",
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    transition: "transform 0.08s ease, box-shadow 0.08s ease, background 0.15s",
    cursor: "pointer",
    userSelect: "none",
    lineHeight: 1,
  };
  const styles = {
    primary: { background: "var(--accent)", color: "#0a0a0a", borderColor: "#0a0a0a" },
    hot: { background: "var(--hot)", color: "#fff", borderColor: "var(--line)" },
    ghost: { background: "transparent", color: "var(--fg)", borderColor: "var(--line)" },
    solid: { background: "var(--fg)", color: "var(--bg)", borderColor: "var(--line)" },
  };
  const [pressed, setPressed] = useState(false);
  const [hover, setHover] = useState(false);
  const shadow = pressed
    ? "0 0 0 var(--line)"
    : hover
    ? "8px 8px 0 var(--line)"
    : "5px 5px 0 var(--line)";
  const transform = pressed ? "translate(3px,3px)" : hover ? "translate(-2px,-2px)" : "translate(0,0)";

  const Tag = as;
  return (
    <Tag
      onClick={onClick}
      href={href}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      style={{ ...base, ...styles[variant], boxShadow: shadow, transform, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Tag chip (small)
function Tag({ children, color = "var(--accent)", style = {} }) {
  return (
    <span
      className="mono"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "5px 9px",
        background: color,
        color: "#0a0a0a",
        fontSize: 10,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        fontWeight: 700,
        border: "2px solid #0a0a0a",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

// Section header (asymmetric brutal)
function SectionHead({ kicker, number, title, lead, align = "left" }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, alignItems: "start", marginBottom: 56 }}>
      <div className="mono" style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", paddingTop: 8 }}>
        <div style={{ color: "var(--muted)" }}>{number}</div>
        <div style={{ marginTop: 4 }}>{kicker}</div>
      </div>
      <div>
        <h2 className="display" style={{ fontSize: "clamp(48px, 7vw, 104px)" }}>{title}</h2>
        {lead && (
          <p style={{ marginTop: 20, maxWidth: 640, fontSize: 18, color: "var(--muted)", lineHeight: 1.45 }}>
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}

// Marquee-style ticker
function Ticker({ items, accent = "var(--accent)" }) {
  const content = items.join("  ✦  ");
  return (
    <div style={{
      borderTop: "var(--border-thick) solid var(--line)",
      borderBottom: "var(--border-thick) solid var(--line)",
      background: accent,
      color: "#0a0a0a",
      overflow: "hidden",
      padding: "18px 0",
      whiteSpace: "nowrap",
    }}>
      <div style={{
        display: "inline-block",
        animation: "ticker 30s linear infinite",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 28,
        letterSpacing: "0.02em",
        textTransform: "uppercase",
      }}>
        <span style={{ paddingRight: 40 }}>{content}</span>
        <span style={{ paddingRight: 40 }}>{content}</span>
        <span style={{ paddingRight: 40 }}>{content}</span>
      </div>
      <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}

// Arrow icon
function Arrow({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
      <path d="M5 12 H19 M13 6 L19 12 L13 18" />
    </svg>
  );
}

Object.assign(window, { Placeholder, BrutalButton, Tag, SectionHead, Ticker, Arrow });

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/bb094349-7a75-4039-947f-26c493ee60fc/files/48aca414-3424-42c5-b553-610449bee153.jpg";

const useInView = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
};

const Particle = ({ style }: { style: React.CSSProperties }) => (
  <div className="particle" style={style} />
);

const ForceArrow = ({ label, color, direction }: { label: string; color: string; direction: "left" | "right" }) => (
  <div className={`flex items-center gap-2 ${direction === "left" ? "flex-row-reverse" : "flex-row"}`}>
    <div className="force-arrow-line" style={{ background: color }} />
    <div className="force-arrow-head" style={{ borderColor: `transparent transparent transparent ${color}`, transform: direction === "left" ? "scaleX(-1)" : "none" }} />
    <span className="force-label" style={{ color }}>{label}</span>
  </div>
);

const StatCard = ({ value, unit, desc, delay }: { value: string; unit: string; desc: string; delay: string }) => {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className="stat-card" style={{ animationDelay: delay, opacity: inView ? undefined : 0, animation: inView ? `fadeUp 0.6s ${delay} both` : "none" }}>
      <div className="stat-value">{value}<span className="stat-unit">{unit}</span></div>
      <div className="stat-desc">{desc}</div>
    </div>
  );
};

const ComparisonBar = ({ label, value, max, color, delay }: { label: string; value: number; max: number; color: string; delay: string }) => {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className="comparison-row" style={{ opacity: inView ? 1 : 0, transition: `opacity 0.5s ${delay}` }}>
      <span className="comp-label">{label}</span>
      <div className="comp-track">
        <div
          className="comp-fill"
          style={{
            width: inView ? `${(value / max) * 100}%` : "0%",
            background: color,
            transition: `width 1.2s ${delay} cubic-bezier(0.16,1,0.3,1)`
          }}
        />
      </div>
      <span className="comp-value" style={{ color }}>{value}×</span>
    </div>
  );
};

const steps = [
  { num: "01", title: "Action Force", body: "The rocket or swimmer pushes water backward with force F.", icon: "ArrowRight", color: "var(--c-cyan)" },
  { num: "02", title: "Newton's 3rd Law", body: "For every action, there is an equal and opposite reaction.", icon: "RefreshCw", color: "var(--c-teal)" },
  { num: "03", title: "Reaction Force", body: "Water pushes back with the same force F — propelling forward.", icon: "ArrowLeft", color: "var(--c-blue)" },
  { num: "04", title: "Why Water Wins", body: "Water's 800× higher density means far greater momentum transfer per push.", icon: "Waves", color: "var(--c-cyan)" },
];

export default function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const { ref: lawRef, inView: lawIn } = useInView(0.1);
  const { ref: stepsRef, inView: stepsIn } = useInView(0.1);
  const { ref: compRef, inView: compIn } = useInView(0.1);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const particles = Array.from({ length: 18 }, (_, i) => ({
    left: `${(i * 37 + 11) % 100}%`,
    top: `${(i * 53 + 7) % 100}%`,
    width: `${4 + (i % 5) * 3}px`,
    height: `${4 + (i % 5) * 3}px`,
    animationDelay: `${(i * 0.4) % 3}s`,
    animationDuration: `${4 + (i % 4)}s`,
  }));

  return (
    <div className="physics-root">
      {/* HERO */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-bg" style={{ transform: `translateY(${scrollY * 0.35}px)` }}>
          <img src={HERO_IMG} alt="Water propulsion visualization" className="hero-img" />
          <div className="hero-overlay" />
        </div>
        <div className="particle-field">
          {particles.map((p, i) => (
            <Particle key={i} style={p} />
          ))}
        </div>
        <div className="hero-content animate-hero">
          <div className="hero-badge">Newton's Third Law</div>
          <h1 className="hero-title">
            Why Water
            <br />
            <span className="hero-accent">Propels Better</span>
            <br />
            Than Air
          </h1>
          <p className="hero-sub">
            A deep dive into action-reaction forces and the physics of fluid propulsion
          </p>
          <div className="hero-scroll-hint">
            <Icon name="ChevronDown" size={20} />
            <span>Explore the science</span>
          </div>
        </div>
        <div className="hero-formula">
          <span className="formula-text">F<sub>action</sub> = −F<sub>reaction</sub></span>
        </div>
      </section>

      {/* LAW INTRO */}
      <section className="section-light">
        <div ref={lawRef} className={`section-inner ${lawIn ? "vis" : ""}`}>
          <div className="eyebrow">The Foundation</div>
          <h2 className="section-title">Newton's Third Law</h2>
          <p className="section-body max-w-2xl mx-auto">
            Every force in nature comes in pairs. When object A exerts a force on object B,
            object B simultaneously exerts an equal force in the opposite direction on object A.
            No exceptions. Ever.
          </p>

          <div className="law-demo">
            <div className="law-obj obj-rocket">
              <span>🚀</span>
              <span className="obj-label">Rocket</span>
            </div>
            <div className="law-arrows">
              <ForceArrow label="Reaction ←" color="var(--c-cyan)" direction="right" />
              <div className="law-eq">=</div>
              <ForceArrow label="→ Action" color="var(--c-teal)" direction="left" />
            </div>
            <div className="law-obj obj-water">
              <span>💧</span>
              <span className="obj-label">Water</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-dark">
        <div className="section-inner">
          <div className="eyebrow" style={{ color: "var(--c-cyan)" }}>The Numbers</div>
          <h2 className="section-title" style={{ color: "#fff" }}>Density Changes Everything</h2>
          <div className="stats-grid">
            <StatCard value="1000" unit=" kg/m³" desc="Density of water" delay="0s" />
            <StatCard value="1.2" unit=" kg/m³" desc="Density of air" delay="0.15s" />
            <StatCard value="800×" unit="" desc="Water denser than air" delay="0.3s" />
            <StatCard value="~0°" unit="C" desc="Near-incompressible fluid" delay="0.45s" />
          </div>
        </div>
      </section>

      {/* STEP BY STEP */}
      <section className="section-light">
        <div ref={stepsRef} className={`section-inner ${stepsIn ? "vis" : ""}`}>
          <div className="eyebrow">Mechanism</div>
          <h2 className="section-title">How Propulsion Works</h2>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <div key={i} className="step-card" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="step-num" style={{ color: s.color }}>{s.num}</div>
                <div className="step-icon-wrap" style={{ background: `${s.color}18`, border: `1px solid ${s.color}40` }}>
                  <Icon name={s.icon as "ArrowRight"} size={22} style={{ color: s.color }} />
                </div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-body">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="section-dark">
        <div ref={compRef} className={`section-inner ${compIn ? "vis" : ""}`}>
          <div className="eyebrow" style={{ color: "var(--c-teal)" }}>Comparison</div>
          <h2 className="section-title" style={{ color: "#fff" }}>Thrust per Push</h2>
          <p className="section-body" style={{ color: "rgba(255,255,255,0.6)" }}>
            Momentum = mass × velocity. More mass moved = more thrust at the same speed.
          </p>
          <div className="comp-chart">
            <ComparisonBar label="Water" value={800} max={800} color="var(--c-cyan)" delay="0.1s" />
            <ComparisonBar label="Glycerin" value={260} max={800} color="var(--c-teal)" delay="0.3s" />
            <ComparisonBar label="Air" value={1} max={800} color="#6b7280" delay="0.5s" />
          </div>
          <div className="comp-note">Relative thrust efficiency (normalized to air = 1×)</div>
        </div>
      </section>

      {/* REAL WORLD */}
      <section className="section-light">
        <div className="section-inner">
          <div className="eyebrow">Applications</div>
          <h2 className="section-title">Nature & Engineering</h2>
          <div className="apps-grid">
            {[
              { emoji: "🐙", title: "Squid & Octopus", body: "Jet propulsion: expel water backward at high speed for rapid escape bursts." },
              { emoji: "🚢", title: "Ship Propellers", body: "Blades push massive water columns backward — ships move forward by reaction." },
              { emoji: "🏊", title: "Swimmers", body: "Hands and feet push water back; water pushes the swimmer forward." },
              { emoji: "🚀", title: "Rocket Nozzles", body: "Some rockets use water injection to increase propellant mass and thrust." },
            ].map((a, i) => (
              <div key={i} className="app-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="app-emoji">{a.emoji}</div>
                <h3 className="app-title">{a.title}</h3>
                <p className="app-body">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KEY EQUATION */}
      <section className="equation-section">
        <div className="eq-bg" />
        <div className="section-inner eq-content">
          <div className="eyebrow" style={{ color: "var(--c-cyan)" }}>The Equation</div>
          <h2 className="section-title" style={{ color: "#fff" }}>Momentum & Impulse</h2>
          <div className="eq-box">
            <div className="eq-line">
              <span className="eq-var">J</span>
              <span className="eq-eq"> = </span>
              <span className="eq-var">F</span>
              <span className="eq-dot">·</span>
              <span className="eq-var">Δt</span>
              <span className="eq-eq"> = </span>
              <span className="eq-var">m</span>
              <span className="eq-dot">·</span>
              <span className="eq-var">Δv</span>
            </div>
            <p className="eq-explain">
              Higher fluid density (m ↑) means greater impulse (J ↑) for the same velocity change —
              making water exponentially more effective for propulsion than air.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="physics-footer">
        <div className="footer-law">Newton's Third Law · Applied Physics</div>
        <div className="footer-sub">For every action, there is an equal and opposite reaction</div>
      </footer>
    </div>
  );
}

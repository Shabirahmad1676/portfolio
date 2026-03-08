export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-grid-lines" />
      <div className="hero-glow" />
      <div className="hero-glow2" />

      <div className="hero-badge">Available for new projects · 2025</div>

      <h1 className="hero-name">
        <span className="accent-char">S</span>habir
        <br />
        <span className="accent-char">A</span>hmad
      </h1>
      <p className="hero-title">
        Full-Stack Engineer &amp; <em>Mobile Architect</em>
      </p>

      <div className="hero-bottom">
        <p className="hero-desc">
          Building production-ready applications with React Native, Next.js, and
          the MERN stack. Designing mission-critical systems and fault-tolerant
          cloud functions that scale.
        </p>
        <div className="hero-stats">
          <div>
            <div className="stat-num">5+</div>
            <div className="stat-label">Projects Shipped</div>
          </div>
          <div>
            <div className="stat-num">3+</div>
            <div className="stat-label">Years Building</div>
          </div>
          <div>
            <div className="stat-num">∞</div>
            <div className="stat-label">Lines of Code</div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-line" />
        Scroll
      </div>
    </section>
  );
}

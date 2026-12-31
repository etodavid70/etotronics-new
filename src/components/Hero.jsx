export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Digital product studio</p>
          <h1>Software built for <span>what’s next.</span></h1>
          <p className="hero-lead">We turn ambitious ideas into intuitive digital products. From custom software to cloud infrastructure, we build technology that grows with your business.</p>
          <div className="cta">
            <a className="btn" href="#contact">Start a project <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#services">Explore our services <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-art">
          <img src="/images/technology-core.svg" alt="A 3D processor connected to glowing circuit traces on a blue circuit board" fetchPriority="high" />
          <div className="art-index" aria-hidden="true">ET / 01</div>
          <div className="art-caption">
            <span className="caption-icon" aria-hidden="true">✳</span>
            <span><strong>Built with purpose</strong><small>Design · Engineering · Support</small></span>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="capabilities">
          <span className="cap-label">Our capabilities</span>
          <span>Software development</span><i aria-hidden="true" />
          <span>Web & mobile</span><i aria-hidden="true" />
          <span>Cloud solutions</span><i aria-hidden="true" />
          <span>Ongoing support</span>
        </div>
      </div>
    </div>
  )
}

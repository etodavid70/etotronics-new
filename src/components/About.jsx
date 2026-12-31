import { ABOUT_POINTS } from '../data.js'
export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="wrap">
        <div className="about-layout">
          <div className="about-image"><img src="/images/studio.jpg" alt="Light-filled contemporary workspace" loading="lazy" /></div>
          <div>
            <p className="eyebrow">03 / About us</p>
            <h2>Engineering with your business in mind.</h2>
            <p className="body-copy">etrotronic is a software engineering team focused on solving practical business challenges. We bring product thinking and technical expertise together to create systems that are easy to use and built to last.</p>
            <ul className="about-points">{ABOUT_POINTS.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ul>
          </div>
        </div>
        <div className="process">
          <p className="eyebrow">Our process</p><h2>How we work together.</h2>
          <div className="process-grid">
            {[
              ['Discover', 'We discuss your goals, users and constraints to define what success looks like.'],
              ['Plan', 'We map the product scope, architecture and milestones before development begins.'],
              ['Build', 'We develop and test in iterations, keeping you involved as the product takes shape.'],
              ['Launch & support', 'We prepare for release and help maintain and improve the product over time.'],
            ].map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </div>
    </section>
  )
}

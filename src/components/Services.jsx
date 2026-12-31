import { SERVICES } from '../data.js'
const images = ['/images/code.jpg', '/images/design.jpg', '/images/circuitry.jpg']
export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow">01 / What we do</p><h2>Technology for every stage.</h2></div>
          <p className="heading-copy">From the first conversation to the final release, we bring the right expertise to each part of your product journey.</p>
        </div>
        <div className="service-grid">
          {SERVICES.slice(0, 3).map((s, index) => (
            <article className="service-card" key={s.title}>
              <img src={images[index]} alt="" loading="lazy" />
              <div className="service-body">
                <span className="service-number">0{index + 1} / SERVICE</span>
                <h3>{s.title}</h3><p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="extra-services">
          {SERVICES.slice(3).map(s => (
            <article className="extra-service" key={s.title}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{s.paths.map(d => <path key={d} d={d} />)}</svg>
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

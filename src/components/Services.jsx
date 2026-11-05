import { SERVICES } from '../data.js'
export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <h2>What we do</h2>
        <p className="sub">From the first idea to long-term support, we cover the whole life of your software.</p>
        <div className="grid">
          {SERVICES.map((s) => (
            <div className="card" key={s.title}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{s.paths.map((d) => <path key={d} d={d} />)}</svg>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

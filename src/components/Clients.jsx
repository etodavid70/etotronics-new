import { CLIENTS } from '../data.js'
export default function Clients() {
  return (
    <section id="clients" className="band">
      <div className="wrap">
        <h2>Brands we’ve worked with</h2>
        <p className="sub">Businesses that trusted us to turn their ideas into working software.</p>
        <div className="clients">
          {CLIENTS.map((c) => (
            <article className="client" key={c.name}>
              <img src={c.image} alt={`${c.name} logo`} loading="lazy" />
              <div><h3>{c.name}</h3><p>{c.work}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

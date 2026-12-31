import { CLIENTS } from '../data.js'
export default function Clients() {
  return (
    <section id="clients" className="clients-section">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow">02 / Our work</p><h2>Brands we’ve worked with.</h2></div>
          <p className="heading-copy">A look at the kinds of products and platforms we’ve helped bring to life.</p>
        </div>
        <div className="clients">
          {CLIENTS.map(c => <article className="client" key={c.name}>
            <div className="client-logo"><img src={'/' + c.image} alt={c.name + ' logo'} loading="lazy" /></div>
            <div className="client-body"><h3>{c.name}</h3><p>{c.work}</p></div>
          </article>)}
        </div>
      </div>
    </section>
  )
}

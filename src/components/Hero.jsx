export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap">
        <div>
          <p className="tag">Code. Create. Solve.</p>
          <h1>We build software that <span className="t">solves </span><span className="y">real problems.</span></h1>
          <p className="lead">We are a team of passionate software engineers delivering innovative, scalable and reliable solutions that help businesses grow and succeed.</p>
          <div className="cta">
            <a className="btn" href="#contact">Start a project</a>
            <a className="btn ghost" href="#services">See what we do</a>
          </div>
        </div>
        <div className="win" aria-hidden="true">
          <div className="bar"><i /><i /><i /></div>
          <pre>
            <span className="c">{'// etotronics.js\n'}</span>
            <span className="k">const</span> idea = <span className="s">'your business'</span>;{'\n'}
            <span className="k">function</span> build(idea) {'{\n  '}
            <span className="k">return</span> {'{\n    '}design: <span className="s">'user-friendly'</span>,{'\n    '}scale: <span className="s">'cloud-ready'</span>,{'\n    '}security: <span className="s">'built in'</span>,{'\n    '}support: <span className="s">'ongoing'</span>{'\n  };\n}\n\n'}
            <span className="k">build</span>(idea); <span className="c">// powerful software</span>
          </pre>
        </div>
      </div>
    </div>
  )
}

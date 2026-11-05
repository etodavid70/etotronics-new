import { ABOUT_POINTS } from '../data.js'
export default function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <div>
          <h2>Innovative solutions. Real impact.</h2>
          <p className="sub" style={{ marginBottom: 0 }}>etotronics is a team of software engineers who turn your ideas into powerful software. Let’s build the future together.</p>
        </div>
        <ul>{ABOUT_POINTS.map(([a, b]) => <li key={a}>{a}<span>{b}</span></li>)}</ul>
      </div>
    </section>
  )
}

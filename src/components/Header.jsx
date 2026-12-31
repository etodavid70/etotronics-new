import Logo from './Logo.jsx'
export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a href="#top" aria-label="etrotronic home"><Logo /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#clients">Our work</a>
          <a href="#about">About</a>
          <a className="btn nav-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
        <details className="mobile-nav">
          <summary>Menu <span aria-hidden="true">☰</span></summary>
          <nav aria-label="Mobile navigation" onClick={e => {
            if (e.target.closest('a')) e.currentTarget.parentElement.open = false
          }}>
            <a href="#services">Services</a>
            <a href="#clients">Our work</a>
            <a href="#about">About</a>
            <a className="btn" href="#contact">Let’s talk ↗</a>
          </nav>
        </details>
      </div>
    </header>
  )
}

import Logo from './Logo.jsx'
export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a href="#top" aria-label="etotronics home"><Logo /></a>
        <nav>
          <a className="h" href="#services">Services</a>
          <a className="h" href="#clients">Clients</a>
          <a className="h" href="#about">About</a>
          <a className="btn" href="#contact" style={{ padding: '8px 18px' }}>Contact</a>
        </nav>
      </div>
    </header>
  )
}

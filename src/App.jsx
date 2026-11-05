import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Clients from './components/Clients.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Clients />
        <About />
        <Contact />
      </main>
      <footer><div className="wrap">© 2026 etotronics. Innovative solutions. Real impact.</div></footer>
    </>
  )
}

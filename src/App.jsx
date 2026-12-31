import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Clients from './components/Clients.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Logo from './components/Logo.jsx'
export default function App() {
  return <>
    <Header />
    <main id="top"><Hero /><Services /><Clients /><About /><Contact /></main>
    <footer><div className="wrap footer-content">
      <a href="#top" aria-label="etrotronic home"><Logo /></a>
      <span>© {new Date().getFullYear()} etrotronic. All rights reserved.</span>
      <a href="#top">Back to top ↑</a>
    </div></footer>
  </>
}

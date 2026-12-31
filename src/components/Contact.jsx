import { useState } from 'react'
import { PHONE, EMAIL, FACEBOOK } from '../data.js'
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const set = k => e => setF(previous => ({ ...previous, [k]: e.target.value }))
  const send = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project enquiry from ${f.name}`)
    const body = encodeURIComponent(`${f.msg}\n\n${f.name}\n${f.email}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }
  return (
    <section id="contact" className="contact-section">
      <div className="wrap contact-layout">
        <div>
          <p className="eyebrow">04 / Get in touch</p>
          <h2>Have a project in mind?</h2>
          <p className="body-copy">Tell us about your idea, the challenge you’re facing, or the product you want to improve. We’ll help you explore the next steps.</p>
          <div className="contact-links">
            <a href={`https://wa.me/${PHONE.replace('+', '')}`}><small>Call / WhatsApp</small>{PHONE}</a>
            <a href={`mailto:${EMAIL}`}><small>Email</small>{EMAIL}</a>
            <a href={FACEBOOK.url} target="_blank" rel="noopener noreferrer"><small>Facebook</small>Visit our Facebook page ↗</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={send}>
          <h3>Tell us about your project</h3>
          <label>Your name<input required autoComplete="name" placeholder="Your name" value={f.name} onChange={set('name')} /></label>
          <label>Email address<input required autoComplete="email" type="email" placeholder="you@company.com" value={f.email} onChange={set('email')} /></label>
          <label>Project details<textarea required placeholder="What would you like to build?" value={f.msg} onChange={set('msg')} /></label>
          <button className="btn" type="submit">Send message <span aria-hidden="true">↗</span></button>
          <small>Opens your email app with your message ready to send.</small>
        </form>
      </div>
    </section>
  )
}

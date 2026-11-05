import { useState } from 'react'
import { PHONE, EMAIL, FACEBOOK } from '../data.js'
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = () => {
    const subject = encodeURIComponent(`Project enquiry from ${f.name || 'website'}`)
    const body = encodeURIComponent(`${f.msg}\n\n${f.name}\n${f.email}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }
  return (
    <section id="contact" className="band">
      <div className="wrap">
        <h2>Message us today</h2>
        <p className="sub">Tell us what you want to build. We’ll reply with next steps.</p>
        <div className="contact">
          <div className="info">
            <a href={`https://wa.me/${PHONE.replace('+', '')}`}><small>Call / WhatsApp</small>{PHONE}</a>
            <a href={`mailto:${EMAIL}`}><small>Email</small>{EMAIL}</a>
            <a href={FACEBOOK.url} target="_blank" rel="noopener noreferrer"><small>Facebook</small>{FACEBOOK.handle}</a>
          </div>
          <div className="f">
            <input placeholder="Your name" aria-label="Your name" value={f.name} onChange={set('name')} />
            <input placeholder="Your email" type="email" aria-label="Your email" value={f.email} onChange={set('email')} />
            <textarea placeholder="What would you like to build?" aria-label="Message" value={f.msg} onChange={set('msg')} />
            <button className="btn" type="button" onClick={send}>Send message</button>
          </div>
        </div>
      </div>
    </section>
  )
}

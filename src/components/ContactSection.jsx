import { useState } from 'react'
import ArrowIcon from './ArrowIcon.jsx'
import { services } from '../data/siteData.js'

export default function ContactSection({ initialService = '' }) {
  const [selectedService, setSelectedService] = useState(initialService)

  const submitEnquiry = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const message = [
      'Hi Digvijay Media, I would like to discuss an advertising campaign.',
      '',
      `Name: ${formData.get('name')}`,
      `Mobile: ${formData.get('phone')}`,
      `Email: ${formData.get('email')}`,
      `Service: ${formData.get('service')}`,
      `Preferred location: ${formData.get('location') || 'Not specified'}`,
      '',
      `Message: ${formData.get('message')}`,
    ].join('\n')
    window.location.href = `https://wa.me/918446807929?text=${encodeURIComponent(message)}`
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-orb" />
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <div className="eyebrow light-eyebrow"><span className="eyebrow-line" /> Let&apos;s make it happen</div>
          <h2>Have a brand<br />to <em>put out there?</em></h2>
          <p>Tell us what you&apos;re planning. We&apos;ll get back to you to talk through the right media mix for your campaign.</p>
          <a className="contact-detail" href="tel:+918446807929"><span className="contact-icon">↗</span><span><small>CALL US</small>+91 84468 07929</span></a>
          <a className="contact-detail" href="mailto:digvijaymediahub@gmail.com"><span className="contact-icon">@</span><span><small>EMAIL US</small>digvijaymediahub@gmail.com</span></a>
          <a className="contact-detail" href="https://www.instagram.com/digvijay_media/" target="_blank" rel="noreferrer"><span className="contact-icon">◎</span><span><small>FOLLOW ALONG</small>@digvijay_media</span></a>
          <div className="contact-address">Sno. 77, Sai Krupa Building<br />Pune-Solapur Road, Manjri Bk<br />Pune, Maharashtra 412307</div>
        </div>
        <form className="enquiry-form reveal" onSubmit={submitEnquiry}>
          <span className="form-kicker">START A CONVERSATION</span>
          <h3>Tell us about your campaign.</h3>
          <p>Share a few details and continue the conversation on WhatsApp.</p>
          <div className="form-row">
            <label>Full name<input name="name" type="text" autoComplete="name" placeholder="e.g. Priya Sharma" required /></label>
            <label>Mobile number<input name="phone" type="tel" autoComplete="tel" placeholder="+91" required /></label>
          </div>
          <div className="form-row">
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
            <label>Preferred location<input name="location" type="text" placeholder="City, district or region" /></label>
          </div>
          <div className="form-row form-row-single">
            <label>Advertising service<select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.number} value={service.title}>{service.title}</option>)}</select></label>
          </div>
          <label>Your message<textarea name="message" rows="3" placeholder="Tell us about your campaign, audience and timing..." required /></label>
          <button className="button button-orange form-submit" type="submit">Send message on WhatsApp <ArrowIcon /></button>
          <span className="form-note">WhatsApp opens with your enquiry ready to review and send. Prefer email? <a href="mailto:digvijaymediahub@gmail.com">Email our team.</a></span>
        </form>
      </div>
    </section>
  )
}

import ArrowIcon from './ArrowIcon.jsx'
import BrandMark from './BrandMark.jsx'
import { currentYear } from '../data/siteData.js'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand"><BrandMark /><p>Your brand, our reach.<br />Integrated advertising solutions across Maharashtra.</p><a className="footer-instagram" href="https://www.instagram.com/digvijay_media/" target="_blank" rel="noreferrer">Instagram <ArrowIcon diagonal /></a></div>
        <div className="footer-nav"><span>EXPLORE</span><a href="#about">About us</a><a href="#services">Our services</a><a href="#work">Our portfolio</a><a href="#clients">Our clients</a><a href="#industries">Industries</a><a href="#network">Maharashtra network</a></div>
        <div className="footer-nav footer-contact">
          <span>GET IN TOUCH</span>
          <a className="footer-contact-link" href="tel:+918446807929"><small>PHONE</small><strong>+91 84468 07929</strong></a>
          <a className="footer-contact-link" href="mailto:digvijaymediahub@gmail.com"><small>EMAIL</small><strong>digvijaymediahub@gmail.com</strong></a>
          <a className="footer-contact-link" href="https://www.instagram.com/digvijay_media/" target="_blank" rel="noreferrer"><small>INSTAGRAM</small><strong>@digvijay_media <ArrowIcon diagonal /></strong></a>
          <a className="footer-contact-link" href="https://www.digvijaymedia.com" target="_blank" rel="noreferrer"><small>WEBSITE</small><strong>www.digvijaymedia.com <ArrowIcon diagonal /></strong></a>
          <a className="footer-contact-link" href="https://www.google.com/maps/search/?api=1&query=SNo.+77+Sai+Krupa+Building%2C+Pune-Solapur+Road%2C+Manjri+BK%2C+Pune%2C+Maharashtra+412307" target="_blank" rel="noreferrer"><small>ADDRESS · OPEN IN MAPS</small><strong>SNo. 77 Sai Krupa Building, Pune-Solapur Road, Manjri BK, Pune, Maharashtra 412307 <ArrowIcon diagonal /></strong></a>
          <a className="footer-contact-quote" href="#contact">Request a campaign quote <ArrowIcon diagonal /></a>
        </div>
        <div className="footer-cta"><span>HAVE A CAMPAIGN IN MIND?</span><a href="#contact">Let&apos;s make<br /><em>it happen.</em><ArrowIcon diagonal /></a></div>
      </div>
      <div className="container footer-bottom"><span>© {currentYear} Digvijay Media. All rights reserved.</span><span>YOUR BRAND. OUR REACH.</span><a href="#home">BACK TO TOP ↑</a></div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import ArrowIcon from '../components/ArrowIcon.jsx'
import BrandMark from '../components/BrandMark.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import { currentYear, serviceDetails, services } from '../data/siteData.js'

export default function ServiceDetailPage({ service }) {
  const details = serviceDetails[service.slug]

  return (
    <>
      <div className="scroll-progress" style={{ transform: 'scaleX(0)' }} />
      <div className="topline">
        <div className="container topline-inner">
          <span><span className="status-dot" /> Advertising solutions across Maharashtra</span>
          <a href="tel:+918446807929">Let&apos;s talk <span>+91 84468 07929</span></a>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-wrap">
          <BrandMark homeHref="/" />
          <nav className="main-nav service-page-nav" aria-label="Service navigation">
            <Link to="/#services">All services</Link>
            <Link to="/#work">Our work</Link>
            <Link to="/#network">Maharashtra network</Link>
            <Link className="nav-cta" to="/#contact">Get a quote <ArrowIcon diagonal /></Link>
          </nav>
          <Link className="service-back-link" to="/#services">← Services</Link>
        </div>
      </header>
      <main>
        <section className="service-detail-hero">
          <div className="container service-detail-grid">
            <div className="service-detail-copy">
              <div className="eyebrow light-eyebrow"><span className="eyebrow-line" /> {details.eyebrow}</div>
              <div className="service-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/#services">Services</Link><span>/</span><span>{service.title}</span></div>
              <h1>{service.title}<br /><em>across Maharashtra.</em></h1>
              <p>{details.summary}</p>
              <div className="hero-actions">
                <Link className="button button-orange" to={`/?service=${service.slug}#contact`}>Discuss your campaign <ArrowIcon /></Link>
                <Link className="button button-outline" to="/#work">See our work <ArrowIcon diagonal /></Link>
              </div>
            </div>
            <div className="service-detail-image"><img src={service.image} alt={service.alt} /><span>{service.type.toUpperCase()} · DIGVIJAY MEDIA</span></div>
          </div>
        </section>
        <section className="section service-detail-content">
          <div className="container service-detail-content-grid">
            <div><div className="eyebrow"><span className="eyebrow-line" /> A campaign that fits</div><h2>Make the right<br /><em>move for your brand.</em></h2></div>
            <div className="service-detail-description">
              <p>{service.description} We work with you to understand the audience, locations and timing before discussing available media options for your campaign.</p>
              <div className="service-detail-list">{details.details.map((detail, index) => <div key={detail}><span>0{index + 1}</span><p>{detail}</p></div>)}</div>
              <p className="availability-note">Media availability varies by location and campaign dates. All placements are confirmed against your brief.</p>
            </div>
          </div>
        </section>
        <section className="service-detail-cta">
          <div className="container service-detail-cta-inner">
            <div><div className="eyebrow light-eyebrow"><span className="eyebrow-line" /> Ready when you are</div><h2>Let&apos;s plan your<br /><em>next campaign.</em></h2></div>
            <div><p>Share your locations, dates and campaign goals. Our Pune-based team will help you explore the options.</p><Link className="button button-light" to={`/?service=${service.slug}#contact`}>Get a campaign quote <ArrowIcon /></Link></div>
          </div>
        </section>
        <section className="service-detail-related">
          <div className="container">
            <span>EXPLORE MORE SERVICES</span>
            <div>{services.filter((item) => item.slug !== service.slug).slice(0, 4).map((item) => <Link to={`/services/${item.slug}`} key={item.slug}>{item.title}<ArrowIcon diagonal /></Link>)}</div>
          </div>
        </section>
      </main>
      <footer className="service-page-footer"><div className="container"><BrandMark homeHref="/" /><span>© {currentYear} Digvijay Media · Pune, Maharashtra</span><a href="mailto:digvijaymediahub@gmail.com">digvijaymediahub@gmail.com</a></div></footer>
      <WhatsAppButton />
    </>
  )
}

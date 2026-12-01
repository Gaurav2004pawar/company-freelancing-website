import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ArrowIcon from '../components/ArrowIcon.jsx'
import ContactSection from '../components/ContactSection.jsx'
import HeroSection from '../components/HeroSection.jsx'
import PortfolioSection from '../components/PortfolioSection.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import { services } from '../data/siteData.js'

const reasons = [
  ['01', 'Campaign planning', 'A practical media plan aligned with your campaign goals.'],
  ['02', 'Multiple media formats', 'Outdoor, mobile, LED, print and digital options in one place.'],
  ['03', 'Local targeting', 'Place your brand across Maharashtra or focus on selected markets.'],
  ['04', 'End-to-end support', 'Coordinate formats, scheduling and campaign execution.'],
  ['05', 'Brand visibility', 'Build repeated awareness through the right mix of placements.'],
  ['06', 'Performance marketing', 'Google Ads, Meta campaigns and lead generation support.'],
]

const campaignSteps = [
  ['01', 'Share your campaign goals', 'Tell us about your brand, audience and preferred locations.'],
  ['02', 'Choose the right media mix', 'We recommend outdoor, mobile, LED, print or digital options.'],
  ['03', 'Approve your campaign plan', 'Review placements, creative, timing and campaign scope.'],
  ['04', 'Launch and coordinate', 'Move forward with campaign execution and clear updates.'],
]

const mediaFormats = [
  ['Outdoor', 'Hoardings · Bus shelters'],
  ['Mobile', 'Branding vans · LED vans'],
  ['Digital', 'Screens · Digital campaigns'],
  ['Performance', 'Google Ads · Meta Ads'],
]

const industries = ['Retail & consumer brands', 'Education', 'Real estate', 'Healthcare', 'Automotive', 'Events & entertainment']

const formatCards = [
  { title: 'Outdoor media', number: '01', image: '/images/outdoor-hoarding.jpeg', alt: 'Outdoor advertising hoarding in a roadside location' },
  { title: 'Mobile activation', number: '02', image: '/images/branding-van-jewellery.jpeg', alt: 'Branded mobile advertising van' },
  { title: 'Cycle advertising', number: '03', image: '/images/cycle-advertising-podar.jpeg', alt: 'Cycle advertising campaign in a local area' },
  { title: 'Digital screens', number: '04', image: '/images/digital-displays.jpeg', alt: 'Digital advertising screens in a public venue' },
]

function AboutSection() {
  return (
    <section className="ref-about section" id="about">
      <div className="container ref-about-grid">
        <div className="ref-about-visual reveal">
          <img src="/images/outdoor-hoarding.jpeg" alt="Outdoor advertising hoarding in a roadside location" loading="lazy" />
          <div className="ref-image-caption"><span>Plan / Place</span><strong>Media for your market</strong></div>
        </div>
        <div className="ref-about-copy reveal">
          <span className="ref-kicker">Complete media solutions</span>
          <h2>The right format for every <em>brand goal.</em></h2>
          <p>Digvijay Media combines outdoor, mobile, print, screen and performance channels to build strong campaign coverage.</p>
          <p>Our team helps you select locations, formats and campaign strategies that match your audience and budget.</p>
          <a className="ref-text-link" href="#services">More about Digvijay Media <ArrowIcon diagonal /></a>
          <div className="ref-about-points">
            {['Outdoor hoarding reach', 'Mobile local coverage', 'LED and digital impact', 'Measurable performance'].map((point, index) => (
              <div key={point}><span>0{index + 1}</span><p>{point}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function WhySection() {
  return (
    <section className="ref-why section">
      <div className="container">
        <div className="ref-section-heading reveal">
          <div><span className="ref-kicker">Why Digvijay Media</span><h2>One partner. Complete advertising <em>reach.</em></h2></div>
          <p>Plan, place and manage your campaign across a wide mix of media formats.</p>
        </div>
        <div className="ref-why-grid">
          {reasons.map(([number, title, description]) => (
            <article className="ref-reason-card reveal" key={number}>
              <span>{number}</span><div className="ref-reason-icon" aria-hidden="true"><i /></div>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ClientsSection() {
  return (
    <section className="ref-clients section" id="clients">
      <div className="container ref-clients-inner reveal">
        <span className="ref-kicker">Our clients</span>
        <h2>Trust is built through <em>the work.</em></h2>
        <p>We share client names and logos only when they have been supplied and approved for use. Ask us about references relevant to your campaign.</p>
        <a className="ref-text-link" href="#contact">Talk to our team <ArrowIcon diagonal /></a>
      </div>
    </section>
  )
}

function ServicesSection() {
  const serviceGroups = [
    { title: 'Outdoor hoardings', description: 'High-impact outdoor hoarding advertising across Maharashtra.', image: '/images/outdoor-hoarding.jpeg', slug: 'outdoor-hoarding-advertising' },
    { title: 'Branding & LED vans', description: 'T-shape, L-shape and LED vans that take your brand into the market.', image: '/images/t-shape-van-icici.jpeg', slug: 't-shape-branding-van' },
    { title: 'Digital screens', description: 'LED displays, digital boards and digital screen advertising.', image: '/images/digital-displays.jpeg', slug: 'digital-display-advertising' },
    { title: 'Performance marketing', description: 'Google Ads, Meta Ads, lead generation and campaign management.', image: '/images/cycle-advertising-podar.jpeg', slug: 'performance-marketing' },
  ]

  return (
    <section className="ref-services section" id="services">
      <div className="container">
        <div className="ref-section-heading reveal">
          <div><span className="ref-kicker">What we do</span><h2>Media that moves <em>your brand.</em></h2><p>From the street to the screen, find the right stage for your next big idea.</p></div>
          <Link className="ref-text-link" to="/services/outdoor-hoarding-advertising">Explore all services <ArrowIcon diagonal /></Link>
        </div>
        <div className="ref-service-grid">
          {serviceGroups.map((service, index) => (
            <Link className="ref-service-card reveal" to={`/services/${service.slug}`} key={service.title}>
              <div className="ref-service-image"><img src={service.image} alt="" loading="lazy" /><span>0{index + 1}</span><i><ArrowIcon diagonal /></i></div>
              <div className="ref-service-copy"><h3>{service.title}</h3><p>{service.description}</p><span>Know more <ArrowIcon /></span></div>
            </Link>
          ))}
        </div>
        <div className="ref-service-list" aria-label="All advertising services">
          {services.map((service) => (
            <Link to={`/services/${service.slug}`} key={service.slug}>{service.title}<ArrowIcon diagonal /></Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function IndustriesSection() {
  return (
    <section className="ref-industries section" id="industries">
      <div className="container">
        <div className="ref-section-heading reveal">
          <div>
            <span className="ref-kicker">Industries we serve</span>
            <h2>Campaigns shaped around <em>your audience.</em></h2>
          </div>
          <p>Advertising formats can be tailored to the goals, audiences and locations that matter to your business.</p>
        </div>
        <div className="ref-industries-grid">
          {industries.map((industry, index) => (
            <article className="ref-industry-card reveal" key={industry}>
              <span>0{index + 1}</span>
              <h3>{industry}</h3>
              <ArrowIcon diagonal />
            </article>
          ))}
        </div>
        <p className="ref-industries-note">These are example sectors, not a list of claimed client partnerships.</p>
      </div>
    </section>
  )
}

function NetworkSection() {
  return (
    <section className="ref-network section" id="network">
      <div className="container ref-network-inner">
        <div className="reveal">
          <span className="ref-kicker">Maharashtra network</span>
          <h2>Plan your next campaign <em>across Maharashtra.</em></h2>
          <p>Share the cities or regions you want to reach. We’ll confirm relevant media options, availability and schedules for your campaign before you commit.</p>
          <Link className="ref-primary-button" to="/#contact">Discuss your locations <ArrowIcon diagonal /></Link>
        </div>
        <div className="ref-network-card reveal">
          <span>CAMPAIGN PLANNING</span>
          <strong>Local markets.<br />One connected plan.</strong>
          <p>Media availability depends on location, format and campaign dates.</p>
        </div>
      </div>
    </section>
  )
}

function MediaTicker() {
  const formats = ['OUTDOOR MEDIA', 'BRANDING VANS', 'LED CAMPAIGNS', 'BUS STOP ADS', 'PRINT MEDIA', 'PERFORMANCE ADS']
  return (
    <section className="ref-ticker" aria-label="Media formats we manage">
      <div className="container"><p>Media formats we manage</p></div>
      <div className="ref-ticker-track" aria-hidden="true">
        {[...formats, ...formats].map((format, index) => <span key={`${format}-${index}`}><i />{format}</span>)}
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section className="ref-process section">
      <div className="container">
        <div className="ref-section-heading reveal">
          <div><span className="ref-kicker">Simple by design</span><h2>A good campaign, in <em>four steps.</em></h2><p>A clear, collaborative process from our first conversation to campaign launch.</p></div>
          <a className="ref-text-link" href="#contact">Start a conversation <ArrowIcon diagonal /></a>
        </div>
        <div className="ref-process-grid">
          {campaignSteps.map(([number, title, description]) => (
            <article className="ref-process-step reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FormatGallery() {
  return (
    <section className="ref-formats section" id="formats">
      <div className="container">
        <div className="ref-section-heading reveal">
          <div><span className="ref-kicker">Campaigns in the field</span><h2>Different formats. One clear <em>purpose.</em></h2><p>A look at the outdoor, mobile and screen placements available for your next campaign.</p></div>
          <a className="ref-text-link" href="#contact">Explore campaign formats <ArrowIcon diagonal /></a>
        </div>
        <div className="ref-format-grid">
          {formatCards.map((card) => (
            <article className="ref-format-card reveal" key={card.number}>
              <img src={card.image} alt={card.alt} loading="lazy" />
              <div><span>Media format · {card.number}</span><h3>{card.title}</h3><ArrowIcon diagonal /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ReachSection() {
  return (
    <section className="ref-reach">
      <div className="container ref-reach-inner">
        <div><span className="ref-kicker">Ready when you are</span><h2>Put your brand where it <em>matters.</em></h2><p>Let’s find a smarter way to put your brand in the spotlight.</p></div>
        <a className="ref-primary-button" href="#contact">Enquire now <ArrowIcon diagonal /></a>
      </div>
    </section>
  )
}

function HomePage() {
  const [searchParams] = useSearchParams()
  const requestedService = services.find((service) => service.slug === searchParams.get('service'))
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0)
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }
    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <WhySection />
        <ClientsSection />
        <ServicesSection />
        <IndustriesSection />
        <NetworkSection />
        <MediaTicker />
        <ProcessSection />
        <section className="ref-media-strip" aria-label="Advertising formats">
          {mediaFormats.map(([title, detail], index) => <article key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{detail}</p></article>)}
        </section>
        <PortfolioSection />
        <FormatGallery />
        <ContactSection initialService={requestedService?.title || ''} />
      </main>
      <ReachSection />
      <SiteFooter />
      <WhatsAppButton />
    </>
  )
}

export default HomePage

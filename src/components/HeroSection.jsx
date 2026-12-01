import ArrowIcon from './ArrowIcon.jsx'

export default function HeroSection() {
  return (
    <section className="hero ref-hero" id="home">
      <div className="ref-hero-orbit ref-hero-orbit-one" />
      <div className="ref-hero-orbit ref-hero-orbit-two" />
      <div className="container hero-grid ref-hero-grid">
        <div className="hero-copy">
          <div className="ref-hero-kicker"><i /> Advertising across Maharashtra</div>
          <h1>Your Brand,<br /><span>Our Reach.</span><br />Be Seen Everywhere.</h1>
          <p className="hero-intro">Complete advertising and marketing solutions across Maharashtra. From outdoor hoardings to digital performance campaigns, we help your brand reach the right audience.</p>
          <div className="hero-actions">
            <a className="button button-orange" href="#contact">Start your campaign <ArrowIcon diagonal /></a>
            <a className="button ref-hero-secondary" href="#services">Explore services <ArrowIcon /></a>
          </div>
          <div className="hero-note">OUTDOOR / MOBILE / DIGITAL</div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame">
            <img className="hero-main-image" src="/images/branding-van-jewellery.jpeg" alt="Branded mobile advertising van in a supplied campaign photo" />
            <div className="image-caption"><span className="caption-dot" /> More reach, less spend <ArrowIcon diagonal /></div>
          </div>
          <div className="hero-stamp"><span>01 → ∞</span><small>ADVERTISING ACROSS MAHARASHTRA</small></div>
          <div className="hero-3d-scene" aria-hidden="true">
            <span className="hero-orbit hero-orbit-one" />
            <span className="hero-orbit hero-orbit-two" />
            <span className="hero-orb-core">DM</span>
          </div>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to learn about Digvijay Media" className="ref-scroll-cue">SCROLL TO EXPLORE <span>↓</span></a>
    </section>
  )
}

import { useState } from 'react'
import ArrowIcon from './ArrowIcon.jsx'
import { projects } from '../data/siteData.js'

const spotlights = [
  { category: 'Outdoor media', project: projects[0], description: 'Hoarding placements can help keep your message visible across the locations that matter to your campaign.' },
  { category: 'Mobile campaigns', project: projects[1], description: 'Take campaign creative into selected neighbourhoods, routes and events with mobile branding formats.' },
  { category: 'Digital screens', project: projects[4], description: 'Schedule visual creative in digital screen environments and public venues.' },
  { category: 'Print & performance', project: projects[6], description: 'Extend your campaign through print placements and digital marketing channels.' },
]

export default function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [previewOpen, setPreviewOpen] = useState(false)
  const activeSpotlight = spotlights[activeIndex]
  const changeSpotlight = (direction) => {
    setActiveIndex((index) => (index + direction + spotlights.length) % spotlights.length)
  }

  return (
    <>
      <section className="ref-spotlight section" id="work">
        <div className="container">
          <div className="ref-section-heading reveal">
            <div><span className="ref-kicker">Campaign spotlight</span><h2>Media in the <em>real world.</em></h2><p>Explore examples of outdoor, mobile and digital placements for your next campaign.</p></div>
            <a className="ref-text-link" href="#formats">See campaign formats <ArrowIcon diagonal /></a>
          </div>
          <div className="ref-spotlight-card reveal">
            <button className="ref-spotlight-image" type="button" onClick={() => setPreviewOpen(true)} aria-label={`Preview ${activeSpotlight.project.name}`}>
              <img src={activeSpotlight.project.image} alt={activeSpotlight.project.alt} />
              <span>CAMPAIGN EXAMPLE · {String(activeIndex + 1).padStart(2, '0')}</span>
            </button>
            <div className="ref-spotlight-copy">
              <span className="ref-kicker">{activeSpotlight.category}</span>
              <h3>{activeIndex === 0 ? 'Be present along the routes people take every day.' : activeSpotlight.project.name}</h3>
              <p>{activeSpotlight.description}</p>
              <div className="ref-spotlight-tabs" role="group" aria-label="Choose a campaign type">
                {spotlights.map((spotlight, index) => (
                  <button type="button" key={spotlight.category} className={index === activeIndex ? 'active' : ''} aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>{spotlight.category}</button>
                ))}
              </div>
              <div className="ref-spotlight-actions">
                <a className="ref-text-link" href="#contact">Explore portfolio <ArrowIcon diagonal /></a>
                <div>
                  <button type="button" onClick={() => changeSpotlight(-1)} aria-label="Previous campaign"><ArrowIcon diagonal /></button>
                  <button type="button" onClick={() => changeSpotlight(1)} aria-label="Next campaign"><ArrowIcon /></button>
                </div>
              </div>
              <p className="ref-portfolio-note">Images are supplied campaign material or illustrative format previews, not claims of client work.</p>
            </div>
          </div>
        </div>
      </section>

      {previewOpen && (
        <div className="preview-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setPreviewOpen(false)
        }}>
          <section className="preview-dialog" role="dialog" aria-modal="true" aria-labelledby="preview-title">
            <button className="preview-close" type="button" onClick={() => setPreviewOpen(false)} aria-label="Close image preview">×</button>
            <img src={activeSpotlight.project.image} alt={activeSpotlight.project.alt} />
            <div><span>{activeSpotlight.category} · FORMAT PREVIEW</span><h2 id="preview-title">{activeSpotlight.project.name}</h2><p>{activeSpotlight.project.type}</p></div>
          </section>
        </div>
      )}
    </>
  )
}

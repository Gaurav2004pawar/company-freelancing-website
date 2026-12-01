import { Link } from 'react-router-dom'

export default function BrandMark({ homeHref = '#home' }) {
  return (
    <Link className="brand" to={homeHref} aria-label="Digvijay Media home">
      <img src="/images/digvijay-media-logo.jpeg" alt="" />
      <span className="brand-wordmark">DIGVIJAY<span>MEDIA</span></span>
    </Link>
  )
}

import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import ServiceDetailPage from './pages/ServiceDetailPage.jsx'
import { serviceDetails, services } from './data/siteData.js'

function ServicePageRoute() {
  const { slug } = useParams()
  const servicePage = services.find((service) => service.slug === slug)

  useEffect(() => {
    if (!servicePage) return

    const description = document.querySelector('meta[name="description"]')
    const canonical = `https://www.digvijaymedia.com/services/${servicePage.slug}`
    const summary = serviceDetails[servicePage.slug].summary
    document.title = `${servicePage.title} in Maharashtra | Digvijay Media`
    description?.setAttribute('content', summary)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${servicePage.title} | Digvijay Media`)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', summary)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
  }, [servicePage])

  return servicePage ? <ServiceDetailPage service={servicePage} /> : <Navigate to="/" replace />
}

function AppRoutes() {
  const location = useLocation()

  useEffect(() => {
    if (location.pathname === '/') {
      document.title = 'Digvijay Media | Outdoor Advertising & Digital Marketing in Maharashtra'
      document.querySelector('meta[name="description"]')?.setAttribute('content', 'Digvijay Media is a Pune-based integrated advertising agency delivering outdoor, branding van, hoarding, digital display and performance marketing campaigns across Maharashtra.')
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', 'Digvijay Media | Your Brand, Our Reach')
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', 'Powerful outdoor advertising and digital marketing solutions across Maharashtra.')
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', 'https://www.digvijaymedia.com/')
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://www.digvijaymedia.com/')
    }

    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1))
      window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView())
      return
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/services/:slug" element={<ServicePageRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App

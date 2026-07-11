import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function MetaTags({ title, description }) {
  const location = useLocation()

  useEffect(() => {
    const baseTitle = 'Archive'
    const fullTitle = title ? `${title} · ${baseTitle}` : baseTitle
    document.title = fullTitle

    let metaDescription = document.querySelector('meta[name="description"]')
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }
    metaDescription.setAttribute('content', description || 'An anonymous archive of quiet cybersecurity investigations.')

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${window.location.origin}${window.location.pathname}`)

    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (!ogTitle) {
      ogTitle = document.createElement('meta')
      ogTitle.setAttribute('property', 'og:title')
      document.head.appendChild(ogTitle)
    }
    ogTitle.setAttribute('content', fullTitle)

    let ogDescription = document.querySelector('meta[property="og:description"]')
    if (!ogDescription) {
      ogDescription = document.createElement('meta')
      ogDescription.setAttribute('property', 'og:description')
      document.head.appendChild(ogDescription)
    }
    ogDescription.setAttribute('content', description || 'An anonymous archive of quiet cybersecurity investigations.')

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (!ogUrl) {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:url')
      document.head.appendChild(meta)
    }
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `${window.location.origin}${location.pathname}`)
  }, [description, location.pathname, title])

  return null
}

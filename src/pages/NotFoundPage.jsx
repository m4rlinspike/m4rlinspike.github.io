import React from 'react'
import { Link } from 'react-router-dom'
import MetaTags from '../components/MetaTags'

export default function NotFoundPage() {
  return (
    <section className="page page-empty">
      <MetaTags title="Not Found" description="The requested archive page could not be found." />
      <p className="page-intro">The record you requested is not present in this archive.</p>
      <Link to="/vault/" className="back-link">
        Return to the vault
      </Link>
    </section>
  )
}

import React from 'react'
import { Link } from 'react-router-dom'
import MetaTags from '../components/MetaTags'
import { getVaultCategories } from '../lib/loadVault'

export default function HomePage() {
  const categories = getVaultCategories()

  return (
    <section className="page page-vault">
      <MetaTags
        title="Vault"
        description="An anonymous archive of writeups, field notes, and quiet investigations."
      />

      <p className="page-intro">
        A silent index of field notes, investigations, and archived observations.
      </p>

      <div className="category-list">
        {categories.map((category) => (
          <article className="category-item" key={category.slug}>
            <Link to={`/vault/${category.slug}/`} className="archive-link">
              <div className="archive-meta">
                <span>category</span>
                <span>{category.count} {category.count === 1 ? 'writeup' : 'writeups'}</span>
              </div>
              <h2>{category.title}</h2>
            </Link>
          </article>
        ))}
        {!categories.length ? <p className="empty-state">No categories have been indexed.</p> : null}
      </div>
    </section>
  )
}

import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import MetaTags from '../components/MetaTags'
import NotFoundPage from './NotFoundPage'
import { getCategoryWriteups, getVaultCategories } from '../lib/loadVault'
import { formatDate } from '../lib/formatDate'

export default function CategoryPage() {
  const { category: categorySlug } = useParams()
  const category = getVaultCategories().find((entry) => entry.slug === categorySlug)
  const posts = category ? getCategoryWriteups(categorySlug) : []
  const [query, setQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')

  const tags = useMemo(
    () => [...new Set(posts.flatMap((post) => post.tags || []))].sort((a, b) => a.localeCompare(b)),
    [posts]
  )

  const filteredPosts = useMemo(() => {
    const term = query.trim().toLowerCase()
    return posts
      .filter((post) => {
        const matchesTitle = !term || post.title.toLowerCase().includes(term)
        const matchesTag = !selectedTag || post.tags.some((tag) => tag === selectedTag)
        return matchesTitle && matchesTag
      })
      .sort((a, b) => {
        const order = String(a.date || '').localeCompare(String(b.date || ''))
        return sortOrder === 'newest' ? -order : order
      })
  }, [posts, query, selectedTag, sortOrder])

  if (!category) return <NotFoundPage />

  return (
    <section className="page page-vault">
      <MetaTags
        title={category.title}
        description={`Browse ${category.count} writeups in the ${category.title} category.`}
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/vault/">vault</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{category.title}</span>
      </nav>

      <h1 className="page-title">{category.title}</h1>
      <p className="page-intro">{category.count} {category.count === 1 ? 'writeup' : 'writeups'} in this category.</p>

      <div className="archive-controls">
        <label className="search-field" htmlFor="category-search">
          <span className="visually-hidden">Search titles</span>
          <input
            id="category-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles"
          />
        </label>
        <label className="filter-field">
          <span className="visually-hidden">Filter by tag</span>
          <select value={selectedTag} onChange={(event) => setSelectedTag(event.target.value)}>
            <option value="">All tags</option>
            {tags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
          </select>
        </label>
        <label className="filter-field">
          <span className="visually-hidden">Sort by date</span>
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
      </div>

      <div className="archive-list" aria-live="polite">
        {filteredPosts.map((post) => (
          <article className="archive-item" key={post.slug}>
            <Link to={`/vault/${category.slug}/${post.slug}`} className="archive-link">
              <div className="archive-meta">
                <span>{post.platform || category.title}</span>
                <time dateTime={post.date || undefined}>{formatDate(post.date)}</time>
              </div>
              <h2>{post.title}</h2>
              {post.excerpt ? <p>{post.excerpt}</p> : null}
              {post.tags?.length ? (
                <div className="tag-row">
                  {post.tags.map((tag) => <span key={tag} className="tag-pill">{tag}</span>)}
                </div>
              ) : null}
            </Link>
          </article>
        ))}
        {!filteredPosts.length ? <p className="empty-state">No entries match the current filters.</p> : null}
      </div>
    </section>
  )
}

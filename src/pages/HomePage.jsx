import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import MetaTags from '../components/MetaTags'
import { getAllWriteups } from '../lib/loadWriteups'
import { formatDate } from '../lib/formatDate'

export default function HomePage() {
  const [posts, setPosts] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    getAllWriteups()
      .then(setPosts)
      .catch(() => setPosts([]))
  }, [])

  const filteredPosts = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return posts

    return posts.filter((post) => {
      const haystack = [
        post.title,
        post.category,
        post.summary,
        ...(post.tags || []),
        post.content
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(term)
    })
  }, [posts, query])

  return (
    <section className="page page-vault">
      <MetaTags
        title="Vault"
        description="An anonymous archive of field notes, writeups, and quiet investigations."
      />

      <p className="page-intro">
        A silent index of field notes, investigations, and archived observations.
      </p>

      <label className="search-field" htmlFor="vault-search">
        <span className="visually-hidden">Search the vault</span>
        <input
          id="vault-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search titles, tags, categories, or content"
        />
      </label>

      <div className="archive-list" aria-live="polite">
        {filteredPosts.map((post) => (
          <article className="archive-item" key={post.slug}>
            <Link to={`/writeups/${post.slug}`} className="archive-link">
              <div className="archive-meta">
                <span>{post.category || 'Archive'}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </div>
              <h2>{post.title}</h2>
              {post.summary ? <p>{post.summary}</p> : null}
              {post.tags?.length ? (
                <div className="tag-row">
                  {post.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </Link>
          </article>
        ))}

        {!filteredPosts.length ? (
          <p className="empty-state">No entries match the current query.</p>
        ) : null}
      </div>
    </section>
  )
}

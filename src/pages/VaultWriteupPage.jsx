import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'
import MetaTags from '../components/MetaTags'
import NotFoundPage from './NotFoundPage'
import { getCategoryWriteups, getVaultCategories, getVaultWriteup } from '../lib/loadVault'
import { formatDate } from '../lib/formatDate'

const monochromeStyle = {
  ...oneLight,
  'pre[class*="language-"]': { background: '#111111', color: '#f3f3f3' },
  code: { background: '#111111', color: '#f3f3f3' },
  'code[class*="language-"]': { background: '#111111', color: '#f3f3f3' },
  'span[class*="token"]': { color: '#f3f3f3' }
}

function plainText(value) {
  if (Array.isArray(value)) return value.map(plainText).join('')
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  if (value?.props?.children) return plainText(value.props.children)
  return ''
}

function slugifyHeading(value) {
  return value
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-') || 'section'
}

function getHeadings(content) {
  const headings = []
  const counts = new Map()
  let fence = null

  for (const line of content.split('\n')) {
    const fenceMatch = line.match(/^\s{0,3}(```+|~~~+)/)
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0]
      else if (fenceMatch[1][0] === fence) fence = null
      continue
    }
    if (fence) continue

    const match = line.match(/^\s{0,3}(#{2,3})\s+(.+?)\s*#*\s*$/)
    if (!match) continue
    const title = match[2].replace(/[`*_~]/g, '').trim()
    const base = slugifyHeading(title)
    const count = counts.get(base) || 0
    counts.set(base, count + 1)
    headings.push({ level: match[1].length, title, id: count ? `${base}-${count}` : base })
  }

  return headings
}

function CopyableCode({ code, language }) {
  const [copyMessage, setCopyMessage] = useState('')

  async function copyCode() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable.')
      await navigator.clipboard.writeText(code)
      setCopyMessage('Copied')
    } catch (error) {
      setCopyMessage(error instanceof Error ? `Copy failed: ${error.message}` : 'Copy failed; select the code to copy it.')
    }
  }

  return (
    <div className="code-block">
      <button className="copy-code" type="button" onClick={copyCode}>
        {copyMessage || 'Copy'}
      </button>
      <SyntaxHighlighter style={monochromeStyle} language={language || 'text'} PreTag="div">
        {code}
      </SyntaxHighlighter>
      {copyMessage.startsWith('Copy failed') ? <span className="copy-error" role="status">{copyMessage}</span> : null}
    </div>
  )
}

function markdownImageSource(source) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(source)) return source
  return `${import.meta.env.BASE_URL}${source}`
}

export default function VaultWriteupPage() {
  const { category: categorySlug, slug } = useParams()
  const post = getVaultWriteup(categorySlug, slug)
  const category = getVaultCategories().find((entry) => entry.slug === categorySlug)
  const posts = category ? getCategoryWriteups(categorySlug) : []
  const index = posts.findIndex((entry) => entry.slug === slug)
  const headings = useMemo(() => post ? getHeadings(post.content) : [], [post])

  if (!post || !category || index < 0) return <NotFoundPage />

  const newer = index > 0 ? posts[index - 1] : null
  const older = index < posts.length - 1 ? posts[index + 1] : null
  const toc = headings.length >= 4 ? headings : []
  const headingCount = new Map()
  const nextHeadingId = (children) => {
    const title = plainText(children).replace(/[`*_~]/g, '').trim()
    const base = slugifyHeading(title)
    const count = headingCount.get(base) || 0
    headingCount.set(base, count + 1)
    return count ? `${base}-${count}` : base
  }

  return (
    <article className="page article-page">
      <MetaTags title={post.title} description={post.excerpt || `Read ${post.title} in the ${category.title} archive.`} />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/vault/">vault</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/vault/${category.slug}/`}>{category.title}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{post.title}</span>
      </nav>

      <header className="post-head">
        <div className="post-meta">
          <span>{post.platform || category.title}</span>
          {post.difficulty ? <span>{post.difficulty}</span> : null}
          {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : null}
        </div>
        <h1>{post.title}</h1>
        {post.excerpt ? <p className="post-summary">{post.excerpt}</p> : null}
        {post.tags?.length ? (
          <div className="tag-row">
            {post.tags.map((tag) => <span key={tag} className="tag-pill">{tag}</span>)}
          </div>
        ) : null}
      </header>

      {toc.length ? (
        <nav className="table-of-contents" aria-label="Table of contents">
          <h2>Contents</h2>
          <ol>
            {toc.map((heading) => (
              <li className={heading.level === 3 ? 'toc-nested' : undefined} key={heading.id}>
                <button type="button" onClick={() => document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' })}>
                  {heading.title}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      <section className="post-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ node, ...props }) => <a {...props} target="_blank" rel="noreferrer" />,
            img: ({ node, src, ...props }) => <img {...props} src={markdownImageSource(src || '')} loading="lazy" />,
            h2: ({ node, children, ...props }) => <h2 {...props} id={nextHeadingId(children)}>{children}</h2>,
            h3: ({ node, children, ...props }) => <h3 {...props} id={nextHeadingId(children)}>{children}</h3>,
            code({ inline, className, children, ...props }) {
              const language = /language-([\w-]+)/.exec(className || '')?.[1]
              const code = String(children).replace(/\n$/, '')
              return !inline
                ? <CopyableCode code={code} language={language} />
                : <code className={className} {...props}>{children}</code>
            }
          }}
        >
          {post.content}
        </ReactMarkdown>
      </section>

      <nav className="post-navigation" aria-label="Writeup navigation">
        {newer ? (
          <Link to={`/vault/${category.slug}/${newer.slug}`}>
            <span>Newer in {category.title}</span>
            <strong>{newer.title}</strong>
          </Link>
        ) : <span />}
        {older ? (
          <Link className="post-navigation-next" to={`/vault/${category.slug}/${older.slug}`}>
            <span>Older in {category.title}</span>
            <strong>{older.title}</strong>
          </Link>
        ) : <span />}
      </nav>
    </article>
  )
}

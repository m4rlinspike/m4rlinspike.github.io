import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'
import MetaTags from '../components/MetaTags'
import { getAllWriteups } from '../lib/loadWriteups'
import { formatDate } from '../lib/formatDate'

const monochromeStyle = {
  ...oneLight,
  'pre[class*="language-"]': {
    background: '#111111',
    color: '#f3f3f3'
  },
  code: {
    background: '#111111',
    color: '#f3f3f3'
  },
  'code[class*="language-"]': {
    background: '#111111',
    color: '#f3f3f3'
  },
  'span[class*="token"]': {
    color: '#f3f3f3'
  }
}

export default function WriteupPage() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)

  useEffect(() => {
    getAllWriteups().then((posts) => {
      const match = posts.find((entry) => entry.slug === slug)
      setPost(match || null)
    })
  }, [slug])

  if (!post) {
    return (
      <section className="page page-empty">
        <MetaTags title="Not Found" description="The requested archive entry could not be found." />
        <p className="page-intro">No such entry exists in this archive.</p>
        <Link to="/" className="back-link">
          Return to the vault
        </Link>
      </section>
    )
  }

  return (
    <article className="page article-page">
      <MetaTags title={post.title} description={post.summary || `Read ${post.title} in the archive.`} />

      <header className="post-head">
        <div className="post-meta">
          <span>{post.category || 'Archive'}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
        <h1>{post.title}</h1>
        {post.summary ? <p className="post-summary">{post.summary}</p> : null}
        {post.tags?.length ? (
          <div className="tag-row">
            {post.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      <section className="post-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ node, ...props }) => <a {...props} target="_blank" rel="noreferrer" />,
            img: ({ node, ...props }) => <img {...props} loading="lazy" />,
            code({ inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || '')

              return !inline && match ? (
                <SyntaxHighlighter
                  style={monochromeStyle}
                  language={match[1]}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              )
            }
          }}
        >
          {post.content}
        </ReactMarkdown>
      </section>

      <footer className="post-foot">
        <Link to="/" className="back-link">
          ← back to the vault
        </Link>
      </footer>
    </article>
  )
}

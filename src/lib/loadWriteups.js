import matter from 'gray-matter'

const modules = import.meta.glob('/content/writeups/*.md', {
  query: '?raw',
  import: 'default'
})

export async function getAllWriteups() {
  const entries = []

  for (const path in modules) {
    try {
      const raw = await modules[path]()
      const parsed = matter(raw)
      const meta = parsed.data || {}
      const slug = meta.slug || path.split('/').pop().replace('.md', '')

      entries.push({
        slug,
        title: meta.title || slug,
        date: meta.date || '1970-01-01',
        category: meta.category || 'Archive',
        tags: Array.isArray(meta.tags) ? meta.tags : meta.tags ? [meta.tags] : [],
        summary: meta.summary || '',
        content: parsed.content.trim()
      })
    } catch {
      // Ignore unreadable or malformed entries.
    }
  }

  entries.sort((a, b) => new Date(b.date) - new Date(a.date))
  return entries
}

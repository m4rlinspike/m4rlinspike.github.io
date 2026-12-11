import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputFile = path.join(root, 'src', 'generated', 'writeups.json')
const generatedAssets = path.join(root, 'public', 'vault-assets')

function toSlug(filename) {
  return filename
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
}

function firstHeading(content) {
  return content.match(/^#\s+(.+?)\s*#*\s*$/m)?.[1]?.trim() || ''
}

function findField(content, fieldName) {
  const expression = new RegExp(`^\\s*\\*{0,2}${fieldName}:\\*{0,2}\\s*(.+?)\\s*\\*{0,2}\\s*$`, 'im')
  return content.match(expression)?.[1]?.trim() || ''
}

function asList(value) {
  if (Array.isArray(value)) return value.map(String).map((tag) => tag.trim()).filter(Boolean)
  return value ? String(value).split(',').map((tag) => tag.trim()).filter(Boolean) : []
}

function tagsFromContent(content) {
  const match = content.match(/^\s*\*{0,2}tags?\s*:\s*(.+?)\s*\*{0,2}\s*$/im)
  if (!match) return []
  const inlineTags = [...match[1].matchAll(/`([^`]+)`/g)].map((tag) => tag[1].trim()).filter(Boolean)
  return inlineTags.length ? inlineTags : asList(match[1].replace(/\*+$/, '').trim())
}

function normalizeDate(value, filePath) {
  if (value) {
    const date = value instanceof Date ? value : new Date(value)
    if (!Number.isNaN(date.getTime())) return date.toISOString().slice(0, 10)
  }

  const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', path.relative(root, filePath)], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore']
  }).trim()
  if (!date) console.warn(`No front-matter or Git date found for ${path.relative(root, filePath)}.`)
  return date || null
}

function isWithin(parent, candidate) {
  const relative = path.relative(parent, candidate)
  return relative !== '' && !relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative)
}

function rewriteRelativeImages(content, category, categoryDir, markdownPath) {
  return content.replace(/(!\[[^\]]*\]\()([^)]+)(\))/g, (whole, prefix, destination, suffix) => {
    const match = destination.match(/^(\S+)([\s\S]*)$/)
    if (!match) return whole

    const [, imageUrl, title] = match
    if (/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(imageUrl)) return whole

    let resolved
    try {
      resolved = path.resolve(path.dirname(markdownPath), decodeURIComponent(imageUrl))
    } catch {
      throw new Error(`Invalid image URL in ${path.relative(root, markdownPath)}`)
    }

    if (!isWithin(categoryDir, resolved)) {
      throw new Error(`Relative image must stay inside its category folder: ${path.relative(root, markdownPath)}`)
    }

    const relativeAsset = path.relative(categoryDir, resolved)
    const target = path.join(generatedAssets, category, relativeAsset)
    mkdirSync(path.dirname(target), { recursive: true })
    copyFileSync(resolved, target)

    const publicPath = ['vault-assets', category, ...relativeAsset.split(path.sep)]
      .map((part) => encodeURIComponent(part))
      .join('/')
    return `${prefix}${publicPath}${title}${suffix}`
  })
}

function excerptFrom(content) {
  const paragraphs = content
    .replace(/```[\s\S]*?```/g, ' ')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/^\s{0,3}#{1,6}\s+/gm, '')
      .replace(/^\s*\*{0,2}(?:platform|category|difficulty|tools used|room|cve|score)\*{0,2}:\s*.+$/gim, '')
      .replace(/[`*_~>#]/g, '')
      .replace(/\s+/g, ' ')
      .trim())
    .filter((paragraph) => paragraph && !paragraph.startsWith('|') && paragraph.length > 35)

  return (paragraphs[0] || '').slice(0, 240)
}

const categories = []
const writeups = []
const categoryDirs = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => ({ name: entry.name, directory: path.join(root, entry.name) }))
  .filter(({ name, directory }) => name !== 'docs'
    && readdirSync(directory, { withFileTypes: true }).some((entry) => entry.isFile() && /\.md$/i.test(entry.name)))
  .sort((a, b) => a.name.localeCompare(b.name))

for (const { name: category, directory: categoryDir } of categoryDirs) {
  const files = readdirSync(categoryDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.md$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b))

  categories.push({ slug: category, title: category, count: files.length })
  const slugs = new Set()

  for (const filename of files) {
    const markdownPath = path.join(categoryDir, filename)
    const parsed = matter(readFileSync(markdownPath, 'utf8'))
    const slug = toSlug(path.basename(filename, path.extname(filename)))
    if (!slug || slugs.has(slug)) {
      throw new Error(`Empty or duplicate writeup slug in category "${category}": ${filename}`)
    }
    slugs.add(slug)

    const content = rewriteRelativeImages(parsed.content.trim(), category, categoryDir, markdownPath)
    const title = String(parsed.data.title || firstHeading(parsed.content) || path.basename(filename, path.extname(filename))).trim()
    const tags = asList(parsed.data.tags ?? parsed.data.tag)
    if (!tags.length) tags.push(...tagsFromContent(parsed.content))
    const summary = String(parsed.data.summary || parsed.data.excerpt || excerptFrom(parsed.content)).trim()

    writeups.push({
      title,
      slug,
      category,
      date: normalizeDate(parsed.data.date, markdownPath),
      tags,
      difficulty: String(parsed.data.difficulty || findField(parsed.content, 'Difficulty')).trim(),
      platform: String(parsed.data.platform || findField(parsed.content, 'Platform')).trim(),
      excerpt: summary,
      content
    })
  }
}

writeups.sort((a, b) => {
  const dateOrder = String(b.date || '').localeCompare(String(a.date || ''))
  return dateOrder || a.title.localeCompare(b.title)
})

mkdirSync(path.dirname(outputFile), { recursive: true })
writeFileSync(outputFile, `${JSON.stringify({ categories, writeups }, null, 2)}\n`)
console.log(`Generated manifest: ${writeups.length} writeups across ${categories.length} categories.`)

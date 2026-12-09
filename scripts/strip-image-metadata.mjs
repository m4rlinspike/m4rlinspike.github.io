import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function walk(directory) {
  const files = []
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...walk(absolute))
    else if (entry.isFile()) files.push(absolute)
  }
  return files
}

function stripPng(data) {
  const signature = data.subarray(0, 8)
  if (!signature.equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return null

  const chunks = [signature]
  const metadataChunks = new Set(['eXIf', 'tEXt', 'zTXt', 'iTXt', 'iCCP', 'tIME'])
  let offset = 8
  let changed = false

  while (offset + 12 <= data.length) {
    const length = data.readUInt32BE(offset)
    const type = data.toString('ascii', offset + 4, offset + 8)
    const end = offset + length + 12
    if (end > data.length) throw new Error('Malformed PNG chunk length.')
    if (metadataChunks.has(type)) changed = true
    else chunks.push(data.subarray(offset, end))
    offset = end
    if (type === 'IEND') break
  }

  if (offset !== data.length) throw new Error('Malformed PNG chunk stream.')
  return changed ? Buffer.concat(chunks) : null
}

function stripJpeg(data) {
  if (data[0] !== 0xff || data[1] !== 0xd8) return null

  const chunks = [data.subarray(0, 2)]
  let offset = 2
  let changed = false

  while (offset + 2 <= data.length) {
    if (data[offset] !== 0xff) throw new Error('Malformed JPEG marker stream.')
    const start = offset
    while (data[offset] === 0xff) offset += 1
    const marker = data[offset]
    offset += 1

    if (marker === 0xda) {
      chunks.push(data.subarray(start))
      offset = data.length
      break
    }

    if (marker === 0xd9 || marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7)) {
      chunks.push(data.subarray(start, offset))
      continue
    }

    if (offset + 2 > data.length) throw new Error('Truncated JPEG segment.')
    const length = data.readUInt16BE(offset)
    const end = offset + length
    if (end > data.length) throw new Error('Malformed JPEG segment length.')

    const metadata = (marker >= 0xe1 && marker <= 0xed) || marker === 0xef || marker === 0xfe
    if (metadata) changed = true
    else chunks.push(data.subarray(start, end))
    offset = end
  }

  if (offset !== data.length) throw new Error('Malformed JPEG stream.')
  return changed ? Buffer.concat(chunks) : null
}

function stripWebp(data) {
  if (data.toString('ascii', 0, 4) !== 'RIFF' || data.toString('ascii', 8, 12) !== 'WEBP') return null

  const chunks = []
  const metadataChunks = new Set(['EXIF', 'XMP ', 'ICCP'])
  let offset = 12
  let changed = false

  while (offset + 8 <= data.length) {
    const type = data.toString('ascii', offset, offset + 4)
    const length = data.readUInt32LE(offset + 4)
    const end = offset + 8 + length + (length % 2)
    if (end > data.length) throw new Error('Malformed WebP chunk length.')
    if (metadataChunks.has(type)) changed = true
    else chunks.push({ type, data: data.subarray(offset, end) })
    offset = end
  }

  if (offset !== data.length) throw new Error('Malformed WebP chunk stream.')
  if (!changed) return null

  const outputChunks = chunks.map((chunk) => {
    if (chunk.type !== 'VP8X') return chunk.data
    const copy = Buffer.from(chunk.data)
    copy[8] &= ~0x2c
    return copy
  })
  const output = Buffer.concat([data.subarray(0, 12), ...outputChunks])
  output.writeUInt32LE(output.length - 8, 4)
  return output
}

const sourceDirs = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => path.join(root, entry.name))
  .filter((directory) => readdirSync(directory, { withFileTypes: true }).some((entry) => entry.isFile() && /\.md$/i.test(entry.name)))
const files = [...sourceDirs.flatMap(walk), ...walk(path.join(root, 'public'))]
let stripped = 0

for (const file of files) {
  const extension = path.extname(file).toLowerCase()
  const data = readFileSync(file)
  let sanitized = null
  try {
    if (extension === '.png') sanitized = stripPng(data)
    else if (extension === '.jpg' || extension === '.jpeg') sanitized = stripJpeg(data)
    else if (extension === '.webp') sanitized = stripWebp(data)
  } catch (error) {
    throw new Error(`Could not safely process ${path.relative(root, file)}: ${error.message}`)
  }

  if (sanitized) {
    writeFileSync(file, sanitized)
    stripped += 1
  }
}

console.log(`Image metadata stripping complete: ${stripped} image(s) sanitized.`)

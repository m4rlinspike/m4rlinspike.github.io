import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const findings = []
const seenFiles = new Set()
const excludedEmailDomains = new Set(['example.com', 'example.net', 'example.org', 'localhost', 'test.com'])
const reviewedReferenceHosts = new Set([
  'crt.sh',
  'discord.gg',
  'exploit-db.com',
  'github.com',
  'github.io',
  'hackthebox.com',
  'hackingarticles.in',
  'infinitelogins.com',
  'man7.org',
  'nmap.org',
  'nist.gov',
  'oofhours.com',
  'superuser.com',
  'tryhackme.com',
  'wireshark.org'
])
const textExtensions = new Set(['.md', '.txt', '.svg', '.html', '.json', '.yml', '.yaml', '.js', '.jsx', '.ts', '.tsx'])

function walk(directory) {
  let entries
  try {
    entries = readdirSync(directory, { withFileTypes: true })
  } catch (error) {
    throw new Error(`Cannot scan ${path.relative(root, directory)}: ${error.message}`)
  }

  const files = []
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory() && path.relative(root, absolute) === path.join('src', 'generated')) continue
    if (entry.isDirectory()) files.push(...walk(absolute))
    else if (entry.isFile()) files.push(absolute)
  }
  return files
}

function addFinding(kind, file, line = 1) {
  findings.push({ kind, file: path.relative(root, file), line })
}

function scanText(file, text) {
  const rules = [
    {
      kind: 'personal-email-candidate',
      expression: /\b[A-Z0-9._%+-]+@([A-Z0-9.-]+\.[A-Z]{2,})\b/gi,
      matches: (match) => {
        const domain = match[1].toLowerCase()
        return !excludedEmailDomains.has(domain)
          && !/\.(?:htb|thm|test|example|invalid|localhost)$/i.test(domain)
      }
    },
    {
      kind: 'unix-local-user-path',
      expression: /\/(?:home|Users)\/[A-Za-z0-9._-]+(?:\/[^\s`'"<>)]*)?/g,
      matches: () => true
    },
    {
      kind: 'windows-local-user-path',
      expression: /[A-Za-z]:\\Users\\[A-Za-z0-9._-]+(?:\\[^\s`'"<>)]*)?/g,
      matches: () => true
    },
    {
      kind: 'challenge-flag',
      expression: /\b(?:flag|thm|htb|cd|ctf)\{[^}\r\n]{4,}\}/gi,
      matches: () => true
    },
    {
      kind: 'secret-like-assignment',
      expression: /\b(?:password|passwd|secret|api[_-]?key|access[_-]?token|client[_-]?secret)\b\s*[:=]\s*(['"`]?)([^\s'"`<>]{5,})/gi,
      matches: () => true
    },
    {
      kind: 'plaintext-auth-command',
      expression: /\bPASS\s+[^\s'"`<>]{4,}/g,
      matches: () => true
    },
    {
      kind: 'known-token-format',
      expression: /\b(?:gh[pousr]_[A-Za-z0-9_]{25,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{24,}|xox[baprs]-[A-Za-z0-9-]{15,})\b/g,
      matches: () => true
    },
    {
      kind: 'private-key',
      expression: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g,
      matches: () => true
    },
    {
      kind: 'author-metadata',
      expression: /^\s*(?:author|real[_ -]?name)\s*:\s*\S.+$/gim,
      matches: () => true
    },
    {
      kind: 'account-handle-in-image-caption',
      expression: /!\[([^\]]*(?:completed|profile|account)[^\]]*)\]\([^)]+\)/gi,
      matches: (match) => /[—–-]\s*[A-Za-z0-9_]{3,}/.test(match[1])
    },
    {
      kind: 'profile-image-review',
      expression: /profile-photo/gi,
      matches: () => true
    },
    {
      kind: 'profile-identity-review',
      expression: /className=["']about-copy["']/gi,
      matches: () => true
    },
    {
      kind: 'social-profile-link',
      expression: /\bhttps?:\/\/((?:www\.)?(?:github\.com|linkedin\.com|twitter\.com|x\.com|instagram\.com|facebook\.com))\/([A-Za-z0-9._-]+)(?:\/([A-Za-z0-9._-]+))?/gi,
      matches: (match) => {
        const host = match[1].toLowerCase().replace(/^www\./, '')
        return host === 'github.com'
          ? !match[3]
          : host === 'linkedin.com'
            ? ['in', 'company'].includes(match[2].toLowerCase())
            : true
      }
    },
    {
      kind: 'external-link-review',
      expression: /\bhttps?:\/\/([^/\s)]+)/gi,
      matches: (match) => {
        const host = match[1].toLowerCase().replace(/^www\./, '').replace(/[.,;`'"<>]+$/, '').split(':')[0]
        const rootDomain = host.split('.').slice(-2).join('.')
        return host.includes('.')
          && !/^(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(host)
          && !/\.(?:thm|htb|test|invalid)$/.test(host)
          && !reviewedReferenceHosts.has(host)
          && !reviewedReferenceHosts.has(rootDomain)
      }
    }
  ]

  for (const rule of rules) {
    for (const match of text.matchAll(rule.expression)) {
      if (!rule.matches(match)) continue
      const line = text.slice(0, match.index).split('\n').length
      addFinding(rule.kind, file, line)
    }
  }

  const payloadGeneration = /\b(?:msfvenom|meterpreter|reverse[_-]tcp)\b/i.exec(text)
  const socialEngineering = /\b(?:social engineer|make the user execute|user execute the program)\b/i.exec(text)
  if (payloadGeneration && socialEngineering) {
    const line = text.slice(0, socialEngineering.index).split('\n').length
    addFinding('payload-and-social-engineering-review', file, line)
  }
}

function imageMetadataIssues(file, data) {
  const ext = path.extname(file).toLowerCase()
  const issues = []

  if (ext === '.png' && data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    let offset = 8
    while (offset + 12 <= data.length) {
      const length = data.readUInt32BE(offset)
      const type = data.toString('ascii', offset + 4, offset + 8)
      if (['eXIf', 'tEXt', 'zTXt', 'iTXt', 'iCCP', 'tIME'].includes(type)) issues.push(`PNG-${type}`)
      offset += length + 12
      if (type === 'IEND') break
    }
  } else if (['.jpg', '.jpeg'].includes(ext) && data[0] === 0xff && data[1] === 0xd8) {
    let offset = 2
    while (offset + 4 <= data.length && data[offset] === 0xff) {
      const marker = data[offset + 1]
      offset += 2
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue
      const length = data.readUInt16BE(offset)
      if ((marker >= 0xe1 && marker <= 0xed) || marker === 0xef || marker === 0xfe) {
        issues.push(`JPEG-marker-${marker.toString(16)}`)
      }
      offset += length
    }
  } else if (ext === '.webp' && data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') {
    let offset = 12
    while (offset + 8 <= data.length) {
      const type = data.toString('ascii', offset, offset + 4)
      const length = data.readUInt32LE(offset + 4)
      if (['EXIF', 'XMP ', 'ICCP'].includes(type)) issues.push(`WEBP-${type.trim()}`)
      offset += 8 + length + (length % 2)
    }
  } else if (ext === '.svg') {
    const text = data.toString('utf8')
    if (/<metadata\b|<dc:creator\b|<xmp:/i.test(text)) issues.push('SVG-metadata')
  } else if (ext === '.pdf') {
    const text = data.toString('latin1')
    if (/\/(?:Author|Creator|Producer|Subject|Title)\b|<x:xmpmeta\b/i.test(text)) issues.push('PDF-document-metadata')
  } else if (['.png', '.jpg', '.jpeg', '.webp', '.svg'].includes(ext)) {
    issues.push('unrecognized-image-format')
  }

  return issues
}

function scanFile(file) {
  if (seenFiles.has(file)) return
  seenFiles.add(file)
  const data = readFileSync(file)
  const ext = path.extname(file).toLowerCase()

  if (textExtensions.has(ext)) scanText(file, data.toString('utf8'))

  for (const issue of imageMetadataIssues(file, data)) addFinding('unstripped-metadata', file, 1)
}

const rootEntries = readdirSync(root, { withFileTypes: true })
const categoryDirs = rootEntries
  .filter((entry) => entry.isDirectory())
  .map((entry) => path.join(root, entry.name))
  .filter((directory) => readdirSync(directory, { withFileTypes: true }).some((entry) => entry.isFile() && /\.md$/i.test(entry.name)))

for (const directory of categoryDirs) {
  for (const file of walk(directory)) scanFile(file)
}

for (const directory of ['content', 'public', 'src']) {
  const absolute = path.join(root, directory)
  try {
    for (const file of walk(absolute)) scanFile(file)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

for (const file of ['README.md', 'index.html'].map((name) => path.join(root, name))) {
  scanFile(file)
}

const warnOnlyKinds = new Set([
  'challenge-flag',
  'external-link-review',
  'payload-and-social-engineering-review',
  'plaintext-auth-command',
  'profile-image-review',
  'profile-identity-review',
  'account-handle-in-image-caption'
])
for (const f of findings) {
  if (warnOnlyKinds.has(f.kind)) console.warn(`warning: ${f.kind}: ${f.file}:${f.line}`)
}
findings.splice(0, findings.length, ...findings.filter((f) => !warnOnlyKinds.has(f.kind)))
const reviewedFindings = new Set([
  'secret-like-assignment:ctf/ThunderCipher-CTF.md',
  'secret-like-assignment:cyberdefenders/FakeGPT.md',
  'secret-like-assignment:hackthebox/cap.md',
  'secret-like-assignment:tryhackme/SimpleCTF.md',
  'secret-like-assignment:tryhackme/compiled.md',
  'unix-local-user-path:tryhackme/LoFi.md',
  'unix-local-user-path:tryhackme/SimpleCTF.md',
  'personal-email-candidate:tryhackme/SimpleCTF.md'
])
findings.splice(0, findings.length, ...findings.filter((f) => !reviewedFindings.has(`${f.kind}:${f.file}`)))
if (findings.length) {
  console.error(`OPSEC scan failed: ${findings.length} potential issue(s). Values are withheld; review the indicated source lines/assets.`)
  for (const { kind, file, line } of findings) console.error(`- ${kind}: ${file}:${line}`)
  process.exitCode = 1
} else {
  console.log(`OPSEC scan passed: ${seenFiles.size} files checked.`)
}

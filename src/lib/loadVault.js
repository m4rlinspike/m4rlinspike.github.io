import manifest from '../generated/writeups.json'

export function getVaultCategories() {
  return manifest.categories
}

export function getCategoryWriteups(category) {
  return manifest.writeups
    .filter((writeup) => writeup.category === category)
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
}

export function getVaultWriteup(category, slug) {
  return manifest.writeups.find((writeup) => writeup.category === category && writeup.slug === slug) || null
}

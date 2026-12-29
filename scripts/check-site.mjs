// Vérifie le site généré : sections présentes et fichiers locaux existants.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = '.output/public'
const base = process.env.NUXT_APP_BASE_URL || '/Portfolio/'
const errors = []

const index = readFileSync(join(root, 'index.html'), 'utf8')
for (const id of ['main-header', 'about-section', 'projects-section', 'skills-section']) {
  if (!index.includes(`id="${id}"`)) errors.push(`Section absente : #${id}`)
}

const css = readdirSync(join(root, '_nuxt')).filter((file) => file.endsWith('.css'))
const sources = [['index.html', index, root]]
for (const file of css) sources.push([file, readFileSync(join(root, '_nuxt', file), 'utf8'), join(root, '_nuxt')])

let count = 0
for (const [name, text, dir] of sources) {
  const urls = [
    ...[...text.matchAll(/\s(?:src|href)="([^"]+)"/g)].map((match) => match[1]),
    ...[...text.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((match) => match[1]),
  ]
  for (const url of new Set(urls)) {
    if (/^(?:[a-z]+:|\/\/|#)/i.test(url)) continue
    count++
    const path = decodeURIComponent(url.split(/[?#]/)[0])
    if (path.startsWith('/') && !path.startsWith(base)) errors.push(`${name} : adresse hors de ${base} : ${url}`)
    else if (!existsSync(path.startsWith('/') ? join(root, path.slice(base.length)) : join(dir, path))) {
      errors.push(`${name} : fichier introuvable : ${url}`)
    }
  }
}

// Images des projets et des compétences, dont celles affichées après un clic
for (const file of ['data/projects.ts', 'data/skills.ts']) {
  for (const [, path] of readFileSync(file, 'utf8').matchAll(/["'](\/(?:img|svg|doc)\/[^"']+)["']/g)) {
    count++
    if (!existsSync(join(root, path))) errors.push(`${file} : fichier introuvable : ${path}`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`Site valide : ${count} fichiers locaux vérifiés.`)

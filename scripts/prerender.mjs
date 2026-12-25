// Runs after `vite build`: writes a finished HTML file for every page, plus the sitemap
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync, readFileSync } from 'node:fs'
import { getPageMeta, render, routes, SITE_URL } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const headTags = ({ title, description, url, image, largeImage, type, published, jsonLd }) => {
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
  ]
  if (!url) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')

  const property = (name, content) => `<meta property="${name}" content="${escape(content)}" />`
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    property('og:site_name', 'David Vu'),
    property('og:type', type),
    property('og:title', title),
    property('og:description', description),
    property('og:url', url),
    property('og:image', `${SITE_URL}${image}`),
    `<meta name="twitter:card" content="${largeImage ? 'summary_large_image' : 'summary'}" />`
  )
  if (published) tags.push(property('article:published_time', published))
  if (jsonLd) {
    const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLd })
    tags.push(`<script type="application/ld+json">${data.replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}

// Reads the width and height from a PNG or WebP file
const imageSize = (file) => {
  const data = readFileSync(file)
  if (data.toString('latin1', 1, 4) === 'PNG') return [data.readUInt32BE(16), data.readUInt32BE(20)]
  if (data.toString('latin1', 8, 12) !== 'WEBP') return null

  const format = data.toString('latin1', 12, 16)
  if (format === 'VP8X') return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1]
  if (format === 'VP8 ') return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff]
  if (format === 'VP8L') {
    const bits = data.readUInt32LE(21)
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]
  }
  return null
}

// Lets the browser reserve room for each image before it loads
const addImageSizes = (html) =>
  html.replace(/<img src="(\/[^"]+\.(?:png|webp))"/g, (tag, src) => {
    const size = imageSize(`dist${src}`)
    return size ? `${tag} width="${size[0]}" height="${size[1]}"` : tag
  })

const buildPage = (path) => {
  const meta = getPageMeta(path)
  if (meta.image && !existsSync(`dist${meta.image}`)) {
    throw new Error(`Share image for ${path} is missing from the build: ${meta.image}`)
  }
  // React puts preload tags first; move the photos' into the head and drop the small icons'
  const preloads = []
  const body = render(path).replace(/<link rel="preload"[^>]*>/g, (tag) => {
    if (tag.includes('.webp')) preloads.push(tag)
    return ''
  })
  const html = template
    .replace(/<!-- meta -->[\s\S]*<!-- \/meta -->/, () => [headTags(meta), ...preloads].join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${addImageSizes(body)}</div>`)
  if (!html.includes('<div id="root"><')) throw new Error(`${path} rendered empty`)
  return html
}

for (const path of routes) {
  const folder = path === '/' ? 'dist' : `dist${path}`
  await mkdir(folder, { recursive: true })
  await writeFile(`${folder}/index.html`, buildPage(path))
}
await writeFile('dist/404.html', buildPage('/404'))

const urls = routes.map((path) => {
  const { url, published } = getPageMeta(path)
  return `  <url><loc>${url}</loc>${published ? `<lastmod>${published}</lastmod>` : ''}</url>`
})
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
)

await rm('dist-ssr', { recursive: true })
console.log(`Prerendered ${routes.length} pages, 404.html and sitemap.xml`)

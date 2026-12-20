import { build } from 'vite'
import { pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
import { readFile, mkdir, writeFile } from 'node:fs/promises'

// Give every direct link a localized title and summary, even before React starts.
const routes = JSON.parse(await readFile('src/routes.json', 'utf8'))
const metadata = JSON.parse(await readFile('src/metadata.json', 'utf8'))
const template = await readFile('dist/index.html', 'utf8')
const origin = new URL(process.env.SITE_URL || 'https://adoniskpatinde.com').origin
const pageUrl = (path) => origin + path.replace(/\/$/, '') + '/'
// A new image URL lets social clients refresh their thumbnail after a title change.
const cards = {}
for (const lang of Object.keys(metadata['/'])) {
  const path = '/share/adonis-kpatinde-' + lang + '.jpg'
  const hash = createHash('sha256')
    .update(await readFile('dist' + path))
    .digest('hex')
    .slice(0, 10)
  cards[lang] = origin + path + '?v=' + hash
}
const portrait = {
  fr: 'Portrait en noir et blanc',
  en: 'Black and white portrait',
  es: 'Retrato en blanco y negro',
  pt: 'Retrato em preto e branco',
}
const encode = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

// Bundle once. Reload the entry per URL because localized content is initialized
// at module scope. This runs in the build process only, without a browser.
await build({
  publicDir: false,
  build: {
    ssr: 'scripts/static.tsx',
    outDir: 'node_modules/.cache/static',
    rollupOptions: { output: { inlineDynamicImports: true, entryFileNames: 'page.mjs' } },
  },
})
const entry = pathToFileURL('node_modules/.cache/static/page.mjs')
for (const [fr, translations] of Object.entries(routes)) {
  const pages = Object.entries({ fr, ...translations })
  const alternates = [...pages, ['x-default', translations.en]].map(([code, route]) =>
    `<link rel="alternate" hreflang="${code}" href="${pageUrl(route)}" />`
  ).join('\n    ')
  for (const [lang, path] of pages) {
    const folder = 'dist' + path.replace(/\/$/, '')
    const [title, description] = metadata[fr][lang].map(encode)
    // Link preview crawlers read the original HTML without running React.
    const url = pageUrl(path)
    const image = cards[lang]
    const alt = encode(`${portrait[lang]} · ${metadata['/'][lang][0]}`)
    const head = `<link rel="canonical" href="${url}" />
    ${alternates}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Adonis Kpatindé" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${alt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${alt}" />`
    globalThis.location = new URL(url)
    const { markup } = await import(entry.href + '?' + encodeURIComponent(path))
    if (!markup.includes('<main')) throw new Error('Missing content for ' + path)
    const html = template
      .replace('<div id="root"></div>', () => `<div id="root"><div class="static-page">${markup}</div></div>`)
      .replace('<html lang="en">', `<html lang="${lang}">`)
      // Keep the short homepage tab title in every language.
      .replace(/<title>.*?<\/title>/, (current) => (fr === '/' ? current : `<title>${title}</title>`))
      .replace(
        /<meta\s+name="description"[^>]*>/,
        () => `<meta name="description" content="${description}" />`,
      )
      .replace('</head>', () => `  ${head}\n  </head>`)
    await mkdir(folder, { recursive: true })
    await writeFile(folder + '/index.html', html)
    if (path === '/') {
      // Preserve old /en/ bookmarks, including queries and fragments, without a redirect.
      await mkdir('dist/en', { recursive: true })
      await writeFile('dist/en/index.html', html)
    }
  }
}

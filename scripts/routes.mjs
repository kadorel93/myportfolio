import { readFile, mkdir, writeFile } from 'node:fs/promises'

// Give every direct link a localized title and summary, even before React starts.
const routes = JSON.parse(await readFile('src/routes.json', 'utf8'))
const metadata = JSON.parse(await readFile('src/metadata.json', 'utf8'))
const template = await readFile('dist/index.html', 'utf8')
const encode = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

for (const [fr, en] of Object.entries(routes)) {
  for (const [lang, path] of [
    ['fr', fr],
    ['en', en],
  ]) {
    const folder = 'dist' + path.replace(/\/$/, '')
    const [title, description] = metadata[fr][lang].map(encode)
    const head = `<link rel="alternate" hreflang="fr" href="${fr}" />
    <link rel="alternate" hreflang="en" href="${en}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />`
    const html = template
      .replace('lang="fr"', `lang="${lang}"`)
      .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
      .replace(
        /<meta\s+name="description"[^>]*>/,
        () => `<meta name="description" content="${description}" />`,
      )
      .replace('</head>', () => `  ${head}\n  </head>`)
    await mkdir(folder, { recursive: true })
    await writeFile(folder + '/index.html', html)
  }
}

// Render the localized link cards locally, using the exact photo, type and titles of the portfolio.
import { chromium } from 'playwright'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const meta = JSON.parse(await readFile('src/metadata.json', 'utf8'))
const dataUri = async (file, type) =>
  'data:' + type + ';base64,' + (await readFile('public/' + file)).toString('base64')
const portrait = await dataUri('ma-photo.jpg', 'image/jpeg')
const fontRules = await Promise.all(
  [400, 600, 700].map(
    async (weight) =>
      `@font-face {font-family: Schibsted; font-weight:${weight}; src:url(${await dataUri('fonts/SchibstedGrotesk' + weight + '.woff2', 'font/woff2')}) format("woff2")}`,
  ),
)

// Interlaced curves keep the blue motif sharp when social apps shrink the card.
const wave = Array.from({ length: 13 }, (_, n) => {
  const f = n / 12
  return `<path d="M1 ${30 + 43 * f} C${70 - 6 * f} ${-19 + 118 * f} ${116 - 25 * f} ${18 + 20 * f} 155 43 S${241 + 5 * f} ${-47 + 105 * f} 306 33"/>`
}).join('')

const template = `<!doctype html><html><head><meta charset="utf-8">
<style>
  ${fontRules.join('\n')}
  * { margin:0; box-sizing:border-box }
  body { width:1200px; height:630px; overflow:hidden; background:#f6f6f3; color:#111110; font-family:Schibsted, sans-serif; display:flex }
  section { width:660px; position:relative; }
  svg { position:absolute; top:52px; left:54px; stroke:#2b3bf5; fill:none; stroke-width:1.45; stroke-linecap:round }
  h1 { font-weight:700; letter-spacing:-.055em; line-height:.88; font-size:132px; position:absolute; left:47px; top:167px; }
  h1 span { display:block; }
  h2, p { position:absolute; left:53px; white-space:nowrap; }
  h2 { color:#2b3bf5; font-weight:600; font-size:50px; line-height:1.12; letter-spacing:-.04em; top:448px; }
  p { font-weight:400; font-size:36px; letter-spacing:-.025em; line-height:1.22; top:522px; }
  img { width:540px; height:630px; object-fit:cover; object-position:50% 0; filter:grayscale(1); }
</style></head>
<body><section>
 <svg width="272" height="76" viewBox="0 0 308 86">${wave}</svg>
 <h1><span></span><span></span></h1><h2></h2><p></p>
</section><img alt="" src="${portrait}"></body></html>`

await mkdir('public/share', { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, offline: true })
  await page.setContent(template)
  for (const [lang, [title]] of Object.entries(meta['/'])) {
    // Home title format: "Name | Role, Detail".
    const [name, heading = ''] = title.split(' | ')
    // The blue line shows the field, the line under it the current role.
    const parts = heading.split(', ')
    const role = parts.pop()
    const detail = parts.join(', ')
    if (!role || !detail) throw Error('Expected name | role, detail in home page metadata')
    const sizes = await page.evaluate(
      async ({ name, lang, role, detail }) => {
        document.documentElement.lang = lang
        const [first, ...last] = name.split(' ')
        document.querySelector('h1 span').textContent = first
        document.querySelector('h1 span:last-child').textContent = last.join(' ')
        document.querySelector('h2').textContent = role
        document.querySelector('p').textContent = detail
        await document.querySelector('img').decode()
        await document.fonts.ready
        if (![400, 600, 700].every((weight) => document.fonts.check(weight + ' 30px Schibsted')))
          throw Error('Missing fonts')
        const blocks = [...document.querySelectorAll('h1 span,h2,p')].map((el) =>
          el.getBoundingClientRect().toJSON(),
        )
        if (blocks.some((r) => r.right > 625 || r.bottom > 588))
          throw Error('Text out of bounds ' + JSON.stringify(blocks))
        return blocks.map((r) => Math.round(r.right))
      },
      { name, lang, role, detail },
    )
    const bytes = await page.screenshot({ type: 'jpeg', quality: 94 })
    if (bytes.length > 300000) throw Error('Card exceeds the configured size limit')
    await writeFile('public/share/adonis-kpatinde-' + lang + '.jpg', bytes)
    console.log(lang, bytes.length, 'bytes', sizes)
  }
} finally {
  await browser.close()
}

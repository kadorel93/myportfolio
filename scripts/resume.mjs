import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

// Use the same print component as the interactive buttons on the website.
// Render from the local build only. PDF generation needs no network or server.
const baseURL = 'https://portfolio.invalid'
let browser
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
  const files = []
  for (const path of ['/cv/', '/en/cv/', '/es/cv/', '/pt/cv/']) {
    const page = await browser.newPage({
      baseURL,
      reducedMotion: 'reduce',
      viewport: { width: 1440, height: 900 },
    })
    await page.route('**/*', async (route) => {
      const url = new URL(route.request().url())
      if (url.origin !== baseURL) return route.abort()
      const file = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname
      return route.fulfill({ path: resolve('dist', '.' + file) })
    })
    await page.goto(path, { waitUntil: 'networkidle' })
    await page.locator('.resume-sheet .resume-paper').waitFor()
    const href = await page.locator('.resume-actions a[download]').getAttribute('href')
    if (await page.locator('.resume-paper img').count())
      throw new Error('The resume must not include a portrait at ' + path)
    await page.emulateMedia({ media: 'print' })
    const size = await page.evaluate(async () => {
      const paper = document.querySelector('#resume-print .resume-paper')
      await document.fonts.ready
      return {
        height: paper.scrollHeight,
        width: paper.scrollWidth,
        bottom: paper.lastElementChild.getBoundingClientRect().bottom,
      }
    })
    if (size.height > 1124 || size.width > 795 || size.bottom >= 1123)
      throw new Error('Resume exceeds A4 bounds at ' + path + ' ' + JSON.stringify(size))
    const pdf = await page.pdf({ format: 'A4', printBackground: true })
    // Chromium can paginate differently from the print media layout.
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
    if (pages !== 1) throw new Error('Expected one A4 page for ' + path + ', got ' + pages)
    files.push({ href, pdf })
    await page.close()
  }
  for (const { href, pdf } of files) {
    for (const root of ['public', 'dist']) {
      await mkdir(dirname(root + href), { recursive: true })
      await writeFile(root + href, pdf)
    }
    console.log(href)
  }
} finally {
  await browser?.close()
}

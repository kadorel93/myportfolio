import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

// Use the same print component as the interactive buttons on the website.
const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
let browser
try {
  const baseURL = server.resolvedUrls.local[0]
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
  const files = []
  for (const path of ['/cv/', '/en/cv/']) {
    const page = await browser.newPage({
      baseURL,
      reducedMotion: 'reduce',
      viewport: { width: 1440, height: 900 },
    })
    await page.goto(path, { waitUntil: 'networkidle' })
    await page.locator('.resume-sheet .resume-paper').waitFor()
    const href = await page.locator('.resume-actions a[download]').getAttribute('href')
    await page.emulateMedia({ media: 'print' })
    const fits = await page.evaluate(async () => {
      const paper = document.querySelector('#resume-print .resume-paper')
      await document.fonts.ready
      await paper.querySelector('img').decode()
      return (
        paper.scrollHeight <= 1124 &&
        paper.scrollWidth <= 795 &&
        paper.lastElementChild.getBoundingClientRect().bottom < 1123
      )
    })
    if (!fits) throw new Error('Résumé exceeds A4 bounds at ' + path)
    const pdf = await page.pdf({ format: 'A4', printBackground: true })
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
  await server.close()
}

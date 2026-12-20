// Run after npm run build.
import test from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import routes from '../src/routes.json' with { type: 'json' }

const labels = { fr: 'Français', en: 'English', es: 'Español', pt: 'Português' }
const results = { fr: 'Mes résultats', en: 'My results', es: 'Mis resultados', pt: 'Meus resultados' }
const languageSkills = {
  fr: 'Français courant · Anglais intermédiaire',
  en: 'Fluent French · Intermediate English',
  es: 'Francés fluido · Inglés intermedio',
  pt: 'Francês fluente · Inglês intermediário',
}
const privacy = { fr: 'Confidentialité', en: 'Privacy', es: 'Privacidad', pt: 'Privacidade' }
const availability = { fr: 'télétravail', en: 'remote roles', es: 'en remoto', pt: 'trabalho remoto' }

for (const [fr, translations] of Object.entries(routes)) {
  const pages = { fr, ...translations }
  for (const [lang, path] of Object.entries(pages)) {
    const localized = (route) => lang === 'fr' ? route : routes[route][lang]
    test('Readable static page ' + path, async () => {
      const html = await readFile('dist' + path.replace(/\/$/, '') + '/index.html', 'utf8')
      assert.ok(html.includes('<html lang="' + lang + '"'))
      assert.ok(html.includes('class="static-page"'))
      assert.ok(html.includes('<main') && html.includes('<h1'))
      assert.ok(!html.includes('style="opacity:0;'))
      assert.ok(!html.includes('id="resume-print"'))
      assert.ok(html.includes('href="mailto:'))
      assert.ok(html.includes(privacy[lang]))
      assert.doesNotMatch(html, /[→←↗↘↑↓]|icons\/arrow\.svg|flow-arrow/)
      const menu = html.split('<details class="nav-language">')[1].split('</details>')[0]
      for (const [code, label] of Object.entries(labels)) {
        const current = code === lang ? ' aria-current="page"' : ''
        assert.ok(menu.includes('lang="' + code + '" hrefLang="' + code + '"' + current +
          ' href="' + pages[code] + '">' + label + '</a>'))
        assert.ok(html.includes('rel="alternate" hreflang="' + code + '"'))
      }
      for (const [, asset] of html.matchAll(/(?:href|src)="(\/[^"]+\.(?:jpg|svg|png|pdf|webp|xlsx|woff2))"/g))
        await access('dist' + asset)
      if (fr !== '/') assert.ok(!html.includes('<main class="home"'))
      if (fr === '/' || fr === '/cv') {
        assert.ok(html.includes(languageSkills[lang]))
        assert.doesNotMatch(html, /\b(?:fon|goun|mina)\b/i)
      }
      if (fr === '/') {
        const [intro, experience] = html.split('<section id="experience"')
        assert.doesNotMatch(intro, /julaya/i)
        assert.match(experience, /Julaya/)
        assert.match(intro, /Cotonou/)
        const [hero, work] = intro.split('<section id="work"')
        assert.match(hero, /Product Ops · /)
        assert.match(hero, /class="intro">[^<]*Cotonou[^<]*2023/)
        assert.doesNotMatch(hero, /support|soporte|suporte/i)
        assert.ok(hero.includes(availability[lang]))
        assert.ok(!hero.includes('payment-results'))
        assert.ok(work.split('</h2>')[0].includes('>' + results[lang]))
        const cards = work.split('<div class="projects grid">')[1].split('<div class="other-projects">')[0]
        assert.doesNotMatch(cards, /class="meta"/)
        const summaries = [...cards.matchAll(/<h3>[^<]+<\/h3><p>([^<]+)<\/p>/g)].map((m) => m[1])
        assert.equal(summaries.length, 4)
        assert.match(summaries[0], /54 .+ 5 /)
        assert.match(summaries[1], /3 .+ 1 /)
        assert.match(summaries[3], /SIGMA/)
        for (const result of ['/work/routage-mobile-money', '/work/remboursements', '/work/tarifs-virements', '/work/sigma']) {
          const link = 'href="' + localized(result) + '"'
          assert.ok(!hero.includes(link))
          assert.ok(work.includes(link))
        }
        const tourism = 'https://benintourisme.bj' + path
        assert.ok(intro.includes('href="' + tourism + '"'))
        const example = localized('/work/validation-recus')
        assert.ok(html.includes('href="' + example + '#spec"'))
        assert.doesNotMatch(html, /<time dateTime=|class="weather"/)
      }
      if (fr === '/cv') {
        assert.ok(html.includes('<span>' + results[lang] + '</span>'))
        assert.match(html, /class="resume-mobility">Cotonou/)
        assert.doesNotMatch(html.split('class="resume-row"')[0], /julaya|support|soporte|suporte/i)
        assert.match(html, /class="resume-summary">[^<]*54 [^<]*5 [^<]*3 [^<]*1/)
      }
    })
  }
}

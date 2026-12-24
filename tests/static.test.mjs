// Run after npm run build.
import test from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import routes from '../src/routes.json' with { type: 'json' }

const labels = { fr: 'Français', en: 'English' }
const results = { fr: 'Résultats', en: 'Results' }
const languageSkills = {
  fr: 'Français courant · Anglais intermédiaire',
  en: 'French, fluent · English, intermediate',
}
const privacy = { fr: 'Confidentialité', en: 'Privacy' }
const availability = { fr: 'en télétravail', en: 'remote Product Ops' }

test('English opens at / and /en/ remains a working alias', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  const alias = await readFile('dist/en/index.html', 'utf8')
  assert.match(home, /<html lang="en">/)
  assert.match(home, /class="intro">I am Country Support Lead at Julaya/)
  assert.match(home, /<title>Adonis Kpatindé \| Country Support Lead, Product Ops<\/title>/)
  assert.ok(home.includes('href="/en/work/mobile-money-routing"'))
  assert.ok(home.includes('href="/fr/">Français</a>'))
  assert.ok(alias === home, 'English alias must share the homepage content and canonical URL')
  const french = await readFile('dist/fr/index.html', 'utf8')
  assert.match(french, /<html lang="fr">/)
  assert.ok(french.includes('href="/work/routage-mobile-money"'))
  assert.ok(french.includes('href="/">English</a>'))
})

for (const [fr, translations] of Object.entries(routes)) {
  const pages = { fr, ...translations }
  for (const [lang, path] of Object.entries(pages)) {
    const localized = (route) => routes[route][lang] ?? route
    test('Readable static page ' + path, async () => {
      const html = await readFile('dist' + path.replace(/\/$/, '') + '/index.html', 'utf8')
      assert.ok(html.includes('<html lang="' + lang + '"'))
      assert.ok(html.includes('class="static-page"'))
      assert.ok(html.includes('<main') && html.includes('<h1'))
      assert.ok(!html.includes('style="opacity:0;'))
      assert.ok(!html.includes('id="resume-print"'))
      assert.ok(html.includes('href="mailto:'))
      assert.ok(html.includes(privacy[lang]))
      const url = new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1])
      const fullUrl = (route) => new URL(route.replace(/\/$/, '') + '/', url.origin).href
      assert.equal(url.href, fullUrl(path))
      assert.ok(html.includes('property="og:url" content="' + url.href + '"'))
      assert.ok(html.includes('property="og:image" content="' + url.origin + '/share/adonis-kpatinde-' + lang + '.jpg'))
      assert.ok(html.includes('hreflang="x-default" href="' + fullUrl(pages.en) + '"'))
      assert.ok(html.includes('href="' + localized('/') + '#work"'))
      assert.ok(html.includes('href="' + localized('/') + '#contact"'))
      assert.doesNotMatch(html, /[→←↗↘↑↓]|icons\/arrow\.svg|flow-arrow/)
      const menu = html.split('<details class="nav-language">')[1].split('</details>')[0]
      for (const [code, label] of Object.entries(labels)) {
        const current = code === lang ? ' aria-current="page"' : ''
        assert.ok(menu.includes('lang="' + code + '" hrefLang="' + code + '"' + current +
          ' href="' + pages[code] + '">' + label + '</a>'))
        assert.ok(html.includes('rel="alternate" hreflang="' + code + '" href="' + fullUrl(pages[code]) + '"'))
      }
      for (const [, asset] of html.matchAll(/(?:href|src)="(\/[^"]+\.(?:jpg|svg|png|pdf|webp|xlsx|woff2))"/g))
        await access('dist' + asset)
      if (fr !== '/') assert.ok(!html.includes('<main class="home"'))
      assert.doesNotMatch(html, /—/, 'No em dashes')
      assert.doesNotMatch(html, /\/es\/|\/pt\/|Español|Português/)
      if (fr === '/' || fr === '/cv') {
        assert.ok(html.includes(languageSkills[lang]))
        assert.doesNotMatch(html, /venture studio|fonds d’investissement|investment funds/i)
        assert.doesNotMatch(html, /\b(?:fon|goun|mina)\b/i)
        assert.doesNotMatch(html, /110 .+122 /)
      }
      if (fr === '/') {
        const [intro, experience] = html.split('<section id="experience"')
        const [hero, work] = intro.split('<section id="work"')
        assert.doesNotMatch(hero, /class="profession"/, 'No eyebrow above the name')
        const pitch = hero.split('class="intro">')[1].split('</p>')[0]
        assert.match(pitch, /Julaya.*B2B.*(Benin|Bénin).*Togo/)
        assert.match(pitch, /données de paiement|payment data/i)
        assert.ok(hero.includes(availability[lang]))
        assert.match(hero, /Cotonou, B(e|é)nin/)
        assert.doesNotMatch(html, /benintourisme|open-meteo|<time dateTime=|class="weather"/)
        assert.doesNotMatch(html, /Get in touch|Échanger avec moi|View my results|Voir mes résultats/)
        assert.ok(work.split('</h2>')[0].includes('>' + results[lang]))
        const cards = work.split('<div class="projects grid">')[1].split('<div class="other-projects">')[0]
        const summaries = [...cards.matchAll(/<h3>[^<]+<\/h3><p>([^<]+)<\/p>/g)].map((m) => m[1])
        assert.equal(summaries.length, 4)
        assert.match(summaries[0], /54 .+ 5 /)
        assert.match(summaries[1], /MTN.*Moov.*Celtiis/)
        assert.doesNotMatch(html, /3 (jours|days)|13 (tickets|Jira)|3 (marchés|markets)/)
        assert.match(summaries[3], /SIGMA/)
        for (const result of ['/work/routage-mobile-money', '/work/remboursements', '/work/tarifs-virements', '/work/sigma']) {
          const link = 'href="' + localized(result) + '"'
          assert.ok(!hero.includes(link))
          assert.ok(work.includes(link))
        }
        assert.doesNotMatch(html, /400 conversations|1 h 25|40 (avis|ratings)/)
        const example = localized('/work/validation-recus')
        assert.ok(html.includes('href="' + example + '#spec"'))
      }
      if (fr === '/cv') {
        assert.ok(html.includes('<span>' + results[lang] + '</span>'))
        assert.match(html, /class="resume-mobility">Cotonou/)
        const summary = html.split('class="resume-summary">')[1].split('</p>')[0]
        assert.match(summary, /2023.*54 .+5 /)
        assert.doesNotMatch(html, /400 |1 h 25|40 (avis|ratings)/)
        assert.match(html, /class="resume-title">Customer Success.*(Country Support Lead|Responsable Pays Support), Julaya/)
        assert.doesNotMatch(html, /class="resume-collaboration"/)
        assert.doesNotMatch(html, /Save as PDF|Enregistrer en PDF/)
        const experience = html.split('class="resume-row"')[1].split('</ul>')[0]
        assert.match(experience, /MTN.*Moov.*Celtiis/)
        for (const project of ['routage-mobile-money', 'remboursements', 'tarifs-virements', 'sigma']) {
          assert.ok(html.includes('href="' + fullUrl(localized('/work/' + project)) + '"'))
        }
      }
    })
  }
}

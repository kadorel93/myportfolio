// Run after npm run build.
import test from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import routes from '../src/routes.json' with { type: 'json' }

const labels = { fr: 'Français', en: 'English', es: 'Español', pt: 'Português' }
const introWordLimits = { fr: 29, en: 25, es: 29, pt: 28 }
const results = { fr: 'Mes résultats', en: 'My results', es: 'Mis resultados', pt: 'Meus resultados' }
const languageSkills = {
  fr: 'Français courant · Anglais intermédiaire',
  en: 'Fluent French · Intermediate English',
  es: 'Francés fluido · Inglés intermedio',
  pt: 'Francês fluente · Inglês intermediário',
}
const privacy = { fr: 'Confidentialité', en: 'Privacy', es: 'Privacidad', pt: 'Privacidade' }
const availability = { fr: 'télétravail', en: 'remote roles', es: 'en remoto', pt: 'trabalho remoto' }

test('English opens at / and /en/ remains a working alias', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  const alias = await readFile('dist/en/index.html', 'utf8')
  assert.match(home, /<html lang="en">/)
  assert.match(home, /class="intro">I work in Product Ops in Cotonou/)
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
      if (fr === '/' || fr === '/cv') {
        assert.ok(html.includes(languageSkills[lang]))
        assert.match(html, /fintech.*startup.*venture studio/i)
        assert.doesNotMatch(html, /premier paiement|first payment|primer pago|primeiro pagamento/i)
        assert.doesNotMatch(html, /Je vise un poste|I’m interested in Product Ops|Busco un puesto|Busco uma posição|resume-goal/)
        assert.doesNotMatch(html, /\b(?:fon|goun|mina)\b/i)
      }
      if (fr === '/') {
        const [intro, experience] = html.split('<section id="experience"')
        assert.doesNotMatch(intro, /julaya/i)
        assert.match(experience, /Julaya/)
        assert.match(intro, /Cotonou/)
        const [hero, work] = intro.split('<section id="work"')
        assert.match(hero, /Product Ops · /)
        const pitch = hero.split('class="intro">')[1].split('</p>')[0]
        assert.match(pitch, /Product Ops.*Coton(ou|ú).*2023/)
        assert.ok(pitch.trim().split(/\s+/).length <= introWordLimits[lang], 'Keep the introduction concise')
        assert.match(pitch, /retours clients|customer feedback|comentarios de los clientes|feedback dos clientes/i)
        assert.match(pitch, /données de paiement|payment data|datos de pago|dados de pagamento/i)
        assert.match(pitch, /orienter les décisions produit|shape product decisions|orientar las decisiones de producto|orientar decisões de produto/i)
        assert.match(pitch, /mesurer leur impact|measure their impact|medir su impacto|medir seu impacto/i)
        assert.doesNotMatch(pitch, /investor|fonds|venture studio|companies you back|portefeuille/i)
        assert.doesNotMatch(html, /role-list|Target roles|Postes visés/)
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
        const tourism = 'https://benintourisme.bj/' + (lang === 'fr' ? '' : lang + '/')
        assert.ok(intro.includes('href="' + tourism + '"'))
        const example = localized('/work/validation-recus')
        assert.ok(html.includes('href="' + example + '#spec"'))
        assert.doesNotMatch(html, /<time dateTime=|class="weather"/)
      }
      if (fr === '/cv') {
        assert.ok(html.includes('<span>' + results[lang] + '</span>'))
        assert.match(html, /class="resume-mobility">Cotonou/)
        assert.doesNotMatch(html.split('class="resume-row"')[0], /julaya|support|soporte|suporte/i)
        const summary = html.split('class="resume-summary">')[1].split('</p>')[0]
        assert.match(summary, /2023.*<strong>54 .+5 .+<strong>3 .+1 .+2025.*2026/)
        assert.match(html, /class="resume-title">Product Ops.*B2B/)
        assert.match(html, /class="resume-collaboration"/)
        const experience = html.split('class="resume-row"')[1].split('</ul>')[0]
        assert.match(experience, /MTN.*Moov.*Celtiis/)
        assert.doesNotMatch(experience, /venture capital|capital-risque|capital riesgo/i)
        for (const project of ['routage-mobile-money', 'remboursements', 'tarifs-virements', 'sigma']) {
          assert.ok(html.includes('href="' + fullUrl(localized('/work/' + project)) + '"'))
        }
      }
    })
  }
}

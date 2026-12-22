import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import routes from '../src/routes.json' with { type: 'json' }

for (const lang of ['en', 'fr']) {
  test('Project links and outcomes in ' + lang, async () => {
    const home = routes['/'][lang]
    for (const [key, paths] of Object.entries(routes)) {
      if (!key.startsWith('/work/')) continue
      const path = paths[lang] ?? key
      const html = await readFile('dist' + path + '/index.html', 'utf8')
      const summary = html.split('<header class="details-article details-opening">')[1].split('</header>')[0]
      assert.match(summary, /<h1>.+<\/h1>.*class="details-lead">.+class="details-metric">.+class="details-small">.+/)
      assert.doesNotMatch(summary, /What I’d measure|Ce que je mesurerais|—/i)
      const narrative = html.split('<article class="details-article details-body">')[1].split('<figure')[0]
      const sections = key.endsWith('/routage-mobile-money') ? 3 : key.endsWith('/alias-pi-spi') ? 1 : 2
      assert.equal((narrative.match(/<h2>/g) || []).length, sections)
      assert.doesNotMatch(html, /class="details-label">(Results|Résultats)</)
      assert.match(html, new RegExp('href="' + home + '#work" class="details-back"'))
      if (key.endsWith('/routage-mobile-money')) {
        assert.match(summary, /54 .+5 .+B[eé]nin.+Togo/)
        assert.match(narrative, /10.(digit|chiffres).+2024/)
        assert.ok(html.includes('id="simulation"'))
      }
      if (key.endsWith('/remboursements')) {
        assert.match(summary, /MTN.*Moov.*Celtiis/)
        assert.doesNotMatch(html, /3 (jours|days)|médian|median/i)
      }
      if (key.endsWith('/tarifs-virements')) {
        assert.match(summary, /avenant|amendment/)
        assert.ok(html.includes('id="simulation"'))
      }
      if (key.endsWith('/sigma')) {
        assert.match(summary, /SIGMA/)
        assert.match(summary, /(National Microfinance Fund|Fonds national de la microfinance)/)
        assert.ok(html.includes('id="tests"'))
      }
    }
  })
}

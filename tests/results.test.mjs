import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import routes from '../src/routes.json' with { type: 'json' }

for (const lang of ['en', 'fr', 'es', 'pt']) {
  test('Project links and outcomes in ' + lang, async () => {
    const home = routes['/'][lang]
    for (const [key, paths] of Object.entries(routes)) {
      if (!key.startsWith('/work/')) continue
      const path = paths[lang] ?? key
      const html = await readFile('dist' + path + '/index.html', 'utf8')
      const summary = html.split('<header class="details-article details-opening">')[1].split('</header>')[0]
      assert.match(summary, /<h1>.+<\/h1>.*class="details-lead">.+class="details-metric">.+class="details-small">.+/)
      assert.doesNotMatch(summary, /Julaya|What I’d measure|Ce que je mesurerais/i)
      const narrative = html.split('<article class="details-article details-body">')[1].split('<figure')[0]
      assert.equal((narrative.match(/<h2>/g) || []).length, 2)
      assert.match(html, new RegExp('href="' + home + '#work" class="details-back"'))
      if (key.endsWith('/routage-mobile-money')) {
        assert.match(summary, /54 .+5 .+2 .+B[eé]n[ií][nm].+Togo/)
        assert.ok(html.includes('id="simulation"'))
      }
      if (key.endsWith('/remboursements')) {
        assert.match(summary, /MTN.*Moov.*Celtiis/)
        assert.match(summary, /3 .+ 1 .*2025.*2026/)
      }
      if (key.endsWith('/tarifs-virements')) {
        assert.match(summary, /avenant|amendment|adenda|aditivo/)
        assert.ok(html.includes('id="simulation"'))
      }
      if (key.endsWith('/sigma')) {
        assert.match(summary, /SIGMA/)
        assert.match(narrative, /fict[ií]/)
        assert.ok(html.includes('id="tests"'))
      }
    }
  })
}

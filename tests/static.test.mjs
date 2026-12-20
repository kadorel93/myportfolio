// Run after npm run build.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import routes from '../src/routes.json' with { type: 'json' }

for (const [fr, en] of Object.entries(routes)) {
  for (const [lang, path] of [['fr', fr], ['en', en]]) {
    test('Readable static page ' + path, async () => {
      const html = await readFile('dist' + path.replace(/\/$/, '') + '/index.html', 'utf8')
      assert.ok(html.includes('<html lang="' + lang + '"'))
      assert.ok(html.includes('class="static-page"'))
      assert.ok(html.includes('<main') && html.includes('<h1'))
      assert.ok(!html.includes('style="opacity:0;'))
      assert.ok(!html.includes('id="resume-print"'))
      assert.ok(html.includes('href="mailto:'))
      assert.ok(html.includes(lang === 'fr' ? 'Confidentialité' : 'Privacy'))
      if (fr !== '/') assert.ok(!html.includes('<main class="home"'))
      if (fr === '/') {
        const [intro, experience] = html.split('<section id="experience"')
        assert.doesNotMatch(intro, /julaya/i)
        assert.match(experience, /Julaya/)
        assert.match(intro, /Cotonou/)
        assert.match(intro, lang === 'fr' ? /télétravail/ : /remote roles/)
        const tourism = lang === 'fr' ? 'https://benintourisme.bj/' : 'https://benintourisme.bj/en/'
        assert.ok(intro.includes('href="' + tourism + '"'))
        const example = lang === 'fr' ? '/work/validation-recus' : routes['/work/validation-recus']
        assert.ok(html.includes('href="' + example + '#spec"'))
        assert.doesNotMatch(html, /<time dateTime=|class="weather"/)
      }
      if (fr === '/cv') {
        assert.match(html, /class="resume-mobility">Cotonou/)
        assert.doesNotMatch(html.split('class="resume-row"')[0], /julaya/i)
      }
    })
  }
}

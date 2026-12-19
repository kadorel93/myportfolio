// Run with Node 24: node --test paymentData.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { rows, filterRows, summarize } from '../src/paymentData.ts'

const sum = (values) => values.reduce((a, b) => a + b, 0)
const ratio = (subset) => {
  const { success, attempts } = summarize(subset)
  return success / attempts
}
test('Unique daily combinations and mutually exclusive failures', () => {
  assert.equal(rows.length, 168)
  assert.equal(new Set(rows.map((r) => [r.day, r.market, r.network].join('/'))).size, 168)
  for (const row of rows) {
    const { success, attempts, failed, causes } = row
    assert.deepEqual(Object.keys(causes).sort(), ['balance', 'other', 'routing', 'timeout'])
    for (const n of [success, attempts, failed, ...Object.values(causes)]) {
      assert.ok(Number.isInteger(n) && n >= 0)
    }
    assert.equal(sum(Object.values(causes)), failed)
    assert.equal(success + failed, attempts)
  }
})
test('Aggregate over no records is zero', () => {
  assert.deepEqual(summarize([]), {
    attempts: 0,
    success: 0,
    failed: 0,
    causes: { routing: 0, timeout: 0, balance: 0, other: 0 },
  })
})
test('Each of the 48 filter combinations matches independently selected data', () => {
  for (const [period, from, previousFrom] of [
    [7, 22, 15],
    [14, 15, 1],
  ]) {
    for (const market of ['all', 'A', 'B'])
      for (const network of ['all', 'Alpha', 'Beta', 'Gamma']) {
        for (const previous of [false, true]) {
          const first = previous ? previousFrom : from
          const filtered = filterRows(period, market, network, previous)
          const expected = rows.filter(
            (r) =>
              r.day >= first &&
              r.day < first + period &&
              ['all', r.market].includes(market) &&
              ['all', r.network].includes(network),
          )
          assert.deepEqual(filtered, expected)
          assert.equal(filtered.length, period * (market === 'all' ? 2 : 1) * (network === 'all' ? 3 : 1))
          const summary = summarize(filtered)
          for (const key of ['success', 'failed', 'attempts'])
            assert.equal(summary[key], sum(expected.map((r) => r[key])))
          for (const key in summary.causes)
            assert.equal(summary.causes[key], sum(expected.map((r) => r.causes[key])))
        }
      }
  }
})
test('Routing dominates the incident window only and recovery is visible', () => {
  for (const period of [7, 14]) {
    const current = filterRows(period, 'all', 'all')
    const earlier = filterRows(period, 'all', 'all', true)
    const { routing, timeout, balance, other } = summarize(current).causes
    assert.ok(routing > Math.max(timeout, balance, other))
    assert.ok(summarize(earlier).causes.routing < summarize(earlier).causes.balance)
    assert.ok(ratio(current) < ratio(earlier))
  }
  for (let day = 1; day <= 28; day++) {
    const volume = rows.filter((r) => r.day === day)
    const incident = day >= 22 && day <= 24
    assert.ok(incident ? ratio(volume) < 0.96 : ratio(volume) > 0.96)
    for (const r of volume) {
      const affected = incident && r.market === 'B' && r.network === 'Beta'
      assert.ok(affected ? ratio([r]) < 0.88 : ratio([r]) > 0.95)
    }
  }
})

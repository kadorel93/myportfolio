export type Market = 'A' | 'B'
export type Network = 'Alpha' | 'Beta' | 'Gamma'
export type Failure = 'routing' | 'timeout' | 'balance' | 'other'
export type Counts = {
  attempts: number
  success: number
  failed: number
  causes: Record<Failure, number>
}
export type Row = Counts & { day: number; market: Market; network: Network }

// Synthetic daily batches only. Each failed attempt has one primary cause.
function simulate(): Row[] {
  const data: Row[] = []
  const volumes = {
    A: { Alpha: 1720, Beta: 1280, Gamma: 840 },
    B: { Alpha: 1020, Beta: 1660, Gamma: 910 },
  }
  const weekday = [1.04, 1.11, 1.02, 1.08, 1.17, 0.79, 0.71]
  // Additional routing failures in basis points on days 22, 23 and 24.
  const disruption = [1250, 2240, 1470]
  let seed = 137
  function sample(min: number, max: number) {
    seed = (seed * 16807) % 2147483647
    return min + (max - min) * (seed / 2147483647)
  }

  for (let day = 1; day <= 28; day++) {
    const activity = weekday[(day - 1) % 7] * sample(0.94, 1.06)
    const delay = sample(0.65, 1.45)
    for (const market of ['A', 'B'] as const) {
      for (const network of ['Alpha', 'Beta', 'Gamma'] as const) {
        const attempts = Math.round(volumes[market][network] * activity * sample(0.9, 1.1))
        const count = (basisPoints: number) => Math.round((attempts * basisPoints) / 10000)
        const incident = market === 'B' && network === 'Beta' ? (disruption[day - 22] ?? 0) : 0
        const causes = {
          routing: count(sample(28, 64) + incident),
          timeout: count(sample(40, 85) * delay * (network === 'Alpha' ? 1.65 : 1)),
          balance: count(sample(45, 99) * (network === 'Gamma' ? 1.7 : 1)),
          other: count(sample(12, 39)),
        }
        const failed = causes.routing + causes.timeout + causes.balance + causes.other
        data.push({ day, market, network, attempts, failed, success: attempts - failed, causes })
      }
    }
  }
  return data
}

export const rows: Row[] = simulate()

export function summarize(rows: Row[]): Counts {
  const total: Counts = {
    attempts: 0,
    success: 0,
    failed: 0,
    causes: { routing: 0, timeout: 0, balance: 0, other: 0 },
  }
  for (const row of rows) {
    total.attempts += row.attempts
    total.success += row.success
    total.failed += row.failed
    total.causes.routing += row.causes.routing
    total.causes.timeout += row.causes.timeout
    total.causes.balance += row.causes.balance
    total.causes.other += row.causes.other
  }
  return total
}

export function filterRows(
  period: 7 | 14,
  market: Market | 'all',
  network: Network | 'all',
  previous = false,
): Row[] {
  const end = previous ? 28 - period : 28
  return rows.filter(
    (row) =>
      row.day > end - period &&
      row.day <= end &&
      (market === 'all' || row.market === market) &&
      (network === 'all' || row.network === network),
  )
}

export function dailyRates(data: Row[]) {
  return Array.from(new Set(data.map((row) => row.day)), (day) => {
    const totals = summarize(data.filter((row) => row.day === day))
    return { ...totals, day, rate: (totals.success * 100) / totals.attempts }
  })
}

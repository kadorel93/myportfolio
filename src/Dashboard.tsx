import { useState, useLayoutEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { en, localize, t } from './locale'
import {
  dailyRates,
  filterRows,
  summarize,
  type Row,
  type Counts,
  type Failure,
  type Market,
  type Network,
} from './paymentData'
import './dashboard.css'

const locale = t('fr-FR', 'en-US')
const integer = (value: number) => value.toLocaleString(locale)
const decimal = (value: number) =>
  value.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const percent = (value: number) => decimal(value) + t(' %', '%')
const rate = (v: Counts) => (v.success * 100) / v.attempts
const dayName = (day: number) => t('Jour ', 'Day ') + day
const signed = (value: number, isRate = false) =>
  (value < 0 ? '−' : value > 0 ? '+' : '') +
  (isRate ? decimal(Math.abs(value)) + t(' pt', ' pp') : integer(Math.abs(value)))
const causes = {
  routing: t('Erreur de routage', 'Routing error'),
  timeout: t('Délai dépassé', 'Timeout'),
  balance: t('Solde insuffisant', 'Insufficient funds'),
  other: t('Autres causes', 'Other causes'),
}
const actions = {
  routing: t(
    'Je comparerais le réseau attendu au réseau choisi pour les préfixes concernés. Si l’écart se confirme, je transmettrais un cas reproductible aux développeurs, puis je vérifierais les préfixes corrigés et les autres.',
    'I’d compare the expected and selected networks for the affected prefixes. If they differ, I’d give engineering a reproducible case, then retest both changed and unchanged prefixes.',
  ),
  timeout: t(
    'Je rapprocherais les heures d’envoi et de réponse avec l’opérateur. Avant toute nouvelle tentative, je vérifierais le statut final du paiement pour éviter un double débit.',
    'I’d reconcile request and response times with the provider and verify the final payment status before any retry to avoid a duplicate charge.',
  ),
  balance: t(
    'Je vérifierais si le solde disponible couvrait le paiement et les frais. Si le rejet est justifié, je testerais une alerte indiquant le total requis avant confirmation.',
    'I’d check whether the available balance covered both the payment and its fees. For valid declines, I’d test showing the total required before confirmation.',
  ),
  other: t(
    'Je regrouperais les codes de retour avec le support et l’opérateur pour isoler les motifs récurrents avant de demander un correctif.',
    'I’d group response codes with Support and the provider to identify recurring patterns before requesting a fix.',
  ),
}
const keys = Object.keys(causes) as Failure[]
type Filters = { market: Market | 'all'; network: Network | 'all'; period: 7 | 14 }
const defaults: Filters = { market: 'all', network: 'all', period: 14 }
function initialFilters(): Filters {
  const params = new URLSearchParams(location.search)
  const market = params.get('market')
  const network = params.get('network')
  return {
    market: market === 'A' || market === 'B' ? market : 'all',
    network: network === 'Alpha' || network === 'Beta' || network === 'Gamma' ? network : 'all',
    period: params.get('period') === '7' ? 7 : 14,
  }
}

function csvURL(selected: Row[], previous: Row[]) {
  const header = [
    t('Données fictives', 'Simulated data'),
    t('Jour', 'Day'),
    t('Marché', 'Market'),
    t('Réseau', 'Network'),
    t('Tentatives', 'Attempts'),
    t('Réussites', 'Successful'),
    t('Échecs', 'Failed'),
    ...Object.values(causes),
  ]
  const records = (list: Row[], period: string) =>
    list.map((row) => [
      period,
      row.day,
      row.market,
      row.network,
      row.attempts,
      row.success,
      row.failed,
      ...keys.map((key) => row.causes[key]),
    ])
  const content = [
    header,
    ...records(selected, t('Sélection', 'Selected')),
    ...records(previous, t('Comparaison', 'Previous')),
  ]
    .map((line) => line.join(en ? ',' : ';'))
    .join('\r\n')
  return 'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + content)
}

function Trend({ selected, previous }: { selected: Row[]; previous: Row[] }) {
  const now = dailyRates(selected)
  const before = dailyRates(previous)
  const rates = now.map((d) => d.rate)
  const [focus, setFocus] = useState<number | null>(null)
  const i = focus ?? rates.indexOf(Math.min(...rates))
  const step = Math.max(1, Math.ceil((100 - Math.min(...rates, ...before.map((d) => d.rate))) / 4))
  const x = (j: number) => (100 * j) / (rates.length - 1)
  const y = (pct: number) => ((100 - pct) * 25) / step
  const plot = (data: typeof now) => data.map((d, j) => x(j) + ',' + y(d.rate)).join(' ')
  const label = (j: number) =>
    dayName(now[j].day) +
    ' · ' +
    percent(now[j].rate) +
    ' ' +
    t('contre ', 'vs ') +
    percent(before[j].rate) +
    ' (' +
    dayName(before[j].day) +
    ')'
  return (
    <section className="trend" aria-labelledby="trend-title">
      <h2 id="trend-title">{t('Taux de réussite par jour', 'Daily success rate')}</h2>
      <div className="plot-key">
        <span>{t('Jours ', 'Days ') + now[0].day + '–28'}</span>
        <span>{t('Jours ', 'Days ') + before[0].day + '–' + before.at(-1)!.day}</span>
      </div>
      <div className="plot" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((j) => (
          <div key={j} className="tick" style={{ top: j * 25 + '%' }}>
            <span>{100 - j * step}%</span>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
          <defs>
            <linearGradient id="plot-area" x2="0" y2="1">
              <stop stopColor="var(--accent)" stopOpacity=".15" />
              <stop offset="1" stopColor="var(--accent)" stopOpacity=".01" />
            </linearGradient>
          </defs>
          <polygon points={'0,100 ' + plot(now) + ' 100,100'} fill="url(#plot-area)" />
          <polyline
            points={plot(before)}
            stroke="var(--muted)"
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.7"
          />
          <polyline
            points={plot(now)}
            stroke="var(--accent)"
            vectorEffect="non-scaling-stroke"
            strokeWidth="2.8"
          />
        </svg>
        {now.map((day, j) => (
          <span className="day-tick" key={j} style={{ left: x(j) + '%' }}>
            {day.day}
          </span>
        ))}
        <div className="cursor-line" style={{ left: x(i) + '%' }}>
          <i style={{ top: y(now[i].rate) + '%' }} />
        </div>
      </div>
      <input
        className="plot-input"
        type="range"
        min="0"
        max={rates.length - 1}
        step="1"
        value={i}
        aria-label={t('Examiner un jour du graphique', 'Inspect a day on the chart')}
        aria-valuetext={label(i)}
        onChange={(e) => setFocus(Number(e.target.value))}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') {
            const rect = e.currentTarget.getBoundingClientRect()
            setFocus(
              Math.max(
                0,
                Math.min(
                  rates.length - 1,
                  Math.round(((e.clientX - rect.left) / rect.width) * (rates.length - 1)),
                ),
              ),
            )
          }
        }}
      />
      <div className="plot-reading">
        <b>
          {dayName(now[i].day)} · {percent(now[i].rate)}
        </b>
        <span>
          {integer(now[i].success)} / {integer(now[i].attempts)} {t('réussis', 'successful')}
        </span>
        <span>
          {dayName(before[i].day)} · {percent(before[i].rate)}
        </span>
      </div>
    </section>
  )
}

function Findings({
  selected,
  previous,
  onFilter,
  pick,
  setPick,
}: {
  selected: Row[]
  previous: Row[]
  pick: Failure | null
  setPick: (value: Failure) => void
  onFilter: (market: Market, network: Network) => void
}) {
  const stats = summarize(selected)
  const ranked = [...keys].sort((a, b) => stats.causes[b] - stats.causes[a])
  const cause = pick || ranked[0]
  const impact = selected
    .filter((r) => r.day === 28)
    .map(({ market, network }) => {
      const segment = (data: Row[]) =>
        summarize(data.filter((r) => r.market === market && r.network === network))
      const now = segment(selected),
        before = segment(previous)
      return { market, network, count: now.causes[cause], old: before.causes[cause], now, before }
    })
    .sort((a, b) => b.count - a.count)
  const top = impact[0]
  const segment = top.network + t(' · Marché ', ' · Market ') + top.market
  return (
    <div className="breakdown">
      <section aria-labelledby="failure-title">
        <h2 id="failure-title">{t('Causes des échecs', 'Why payments failed')}</h2>
        <p className="dash-note">
          {t('Choisissez un motif pour l’analyser.', 'Select a cause to investigate.')}
        </p>
        <div className="reason-list">
          {ranked.map((key) => {
            const count = stats.causes[key]
            const share = (count * 100) / stats.failed
            return (
              <button data-cause={key} key={key} aria-pressed={cause === key} onClick={() => setPick(key)}>
                <span>{causes[key]}</span>
                <span>
                  {integer(count)} · {share.toLocaleString(locale, { maximumFractionDigits: 1 })}
                  {t(' %', '%')}
                </span>
                <span className="reason-bar">
                  <i style={{ width: share + '%' }} />
                </span>
              </button>
            )
          })}
        </div>
      </section>
      <section className="finding" aria-live="polite" aria-atomic="true">
        <p className="details-label">
          {t('Mon analyse', 'My analysis')} · {causes[cause]}
        </p>
        <h2>{segment}</h2>
        <p>
          {impact.length > 1
            ? t(
                'Sur les ' +
                  integer(stats.causes[cause]) +
                  ' échecs de ce type, ' +
                  integer(top.count) +
                  ' concernent le réseau ' +
                  top.network +
                  ' sur le marché ' +
                  top.market +
                  '. ',
                'Of ' +
                  integer(stats.causes[cause]) +
                  ' failures of this kind, ' +
                  integer(top.count) +
                  ' occurred on ' +
                  top.network +
                  ' in market ' +
                  top.market +
                  '. ',
              )
            : ''}
          {t(
            'Sur ce réseau, la part des tentatives qui échouent pour ce motif passe de ',
            'On this network, the share of attempts failing for this reason went from ',
          )}
          {percent((top.old * 100) / top.before.attempts)} {t('à', 'to')}{' '}
          {percent((top.count * 100) / top.now.attempts)}.
        </p>
        <p>{actions[cause]}</p>
        {impact.length > 1 && (
          <button type="button" className="dash-link" onClick={() => onFilter(top.market, top.network)}>
            {t('Isoler ', 'Isolate ') + segment}
          </button>
        )}
      </section>
    </div>
  )
}

function Priorities() {
  const during = filterRows(7, 'B', 'Beta').filter((row) => row.day <= 24)
  const baseline = filterRows(7, 'B', 'Beta', true).filter((row) => row.day <= 17)
  const after = filterRows(7, 'B', 'Beta').filter((row) => row.day > 24)
  const incidence = (rows: Row[]) => {
    const v = summarize(rows)
    return percent((v.causes.routing * 100) / v.attempts)
  }
  return (
    <section className="decision">
      <p className="details-label">
        {t(
          'Cas fictif · Périmètre fixe · Marché B, réseau Beta',
          'Simulated incident · Fixed scope · Market B, Beta network',
        )}
      </p>
      <h2>{t('Quelle anomalie traiter en premier ?', 'Which issue comes first?')}</h2>
      <p>
        {t(
          'Au jour 23, je demanderais aux développeurs de vérifier le routage avant de modifier le message de solde insuffisant. Un mauvais réseau peut bloquer un paiement valide. Un solde insuffisant peut justifier un refus.',
          'On day 23, I’d ask engineering to investigate routing before revising the insufficient funds message. A wrong route can block a valid payment. Insufficient funds may explain a legitimate decline.',
        )}
      </p>
      <dl>
        {(
          [
            [t('Jours 15–17', 'Days 15–17'), baseline],
            [t('Jours 22–24', 'Days 22–24'), during],
            [t('Jours 25–28', 'Days 25–28'), after],
          ] as const
        ).map(([label, rows]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{incidence(rows)}</dd>
          </div>
        ))}
      </dl>
      <p className="dash-note">
        {t(
          'Part des tentatives qui échouent à cause du routage. Les deux premiers intervalles couvrent les mêmes jours de la semaine.',
          'Share of attempts that fail due to routing. The first two intervals cover the same weekdays.',
        )}
      </p>
      <p>
        {t(
          'Le taux redescend après le jour 24. Avant de clôturer l’incident, je vérifierais les paiements des préfixes concernés et comparerais leur évolution à celle des autres réseaux. Cette courbe seule ne prouve pas qu’un correctif a fonctionné.',
          'The rate drops after day 24. Before closing the incident, I’d check payments for affected prefixes and compare trends across networks. The chart alone cannot establish whether a fix worked.',
        )}
      </p>
      <a className="dash-link" href={localize('/work/routage-mobile-money')}>
        {t('Lire mon étude de cas sur le routage Mobile Money', 'Read my mobile money routing case study')}
      </a>
    </section>
  )
}

export function Dashboard() {
  const [filters, setFilters] = useState(initialFilters)
  const [pick, setPick] = useState<Failure | null>(() => {
    const query = new URLSearchParams(location.search)
    return keys.find((cause) => cause === query.get('cause')) ?? null
  })
  const reduce = useReducedMotion()
  const { market, network, period } = filters
  const selection = [period, market, network].join('-')
  const [resetId, setResetId] = useState(0)
  const selected = filterRows(period, market, network)
  const previous = filterRows(period, market, network, true)
  const current = summarize(selected)
  const prior = summarize(previous)
  useLayoutEffect(() => {
    // A recruiter can share a filtered view or switch languages without losing it.
    const url = new URL(location.href)
    for (const key of ['market', 'network', 'period'] as const) {
      if (filters[key] === defaults[key]) url.searchParams.delete(key)
      else url.searchParams.set(key, String(filters[key]))
    }
    if (pick) url.searchParams.set('cause', pick)
    else url.searchParams.delete('cause')
    history.replaceState(history.state, '', url)
    window.dispatchEvent(new Event('paymentfilters'))
  }, [filters, pick])
  const focusSegment = (market: Market, network: Network) => {
    setFilters({ ...filters, market, network })
    document.getElementById('analysis')?.focus({ preventScroll: true })
    document.getElementById('analysis')?.scrollIntoView({ block: 'start' })
  }
  return (
    <main className="details-page dashboard">
      <div className="details-grid">
        <div className="dashboard-header">
          <p className="details-label">
            {t('Projet personnel · Données fictives', 'Personal project · Simulated data')}
          </p>
          <h1>{t('Suivi des paiements', 'Payments dashboard')}</h1>
          <p>
            {t(
              'Deux marchés, trois réseaux et 28 jours de paiements simulés. Quel réseau explique la baisse du taux de réussite ?',
              'Two markets, three networks and 28 days of simulated payments. Which network drove the drop in success rate?',
            )}
          </p>
        </div>
        <aside
          aria-label={t('Filtres du tableau de bord', 'Dashboard filters')}
          className="dashboard-filters"
        >
          <div className="period-choice">
            <p className="details-label" id="period-label">
              {t('Période', 'Period')}
            </p>
            <div role="group" aria-labelledby="period-label">
              {([7, 14] as const).map((n) => (
                <button
                  key={n}
                  data-period={n}
                  aria-pressed={period === n}
                  onClick={() => setFilters({ ...filters, period: n })}
                >
                  {n} {t('jours', 'days')}
                </button>
              ))}
            </div>
          </div>
          <label>
            <span className="details-label">{t('Marché', 'Market')}</span>
            <select
              id="market"
              value={market}
              onChange={(e) => setFilters({ ...filters, market: e.target.value as Filters['market'] })}
            >
              <option value="all">{t('Tous', 'All')}</option>
              <option value="A">{t('Marché A', 'Market A')}</option>
              <option value="B">{t('Marché B', 'Market B')}</option>
            </select>
          </label>
          <label>
            <span className="details-label">{t('Réseau', 'Network')}</span>
            <select
              id="network"
              value={network}
              onChange={(e) => setFilters({ ...filters, network: e.target.value as Filters['network'] })}
            >
              <option value="all">{t('Tous', 'All')}</option>
              {['Alpha', 'Beta', 'Gamma'].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <div className="filter-actions">
            <button
              data-reset
              onClick={() => {
                setFilters(defaults)
                setPick(null)
                setResetId((id) => id + 1)
              }}
            >
              {t('Réinitialiser', 'Reset filters')}
            </button>
            <a
              data-csv
              className="dash-link"
              href={csvURL(selected, previous)}
              download={t('paiements-fictifs-', 'simulated-payments-') + selection + '.csv'}
            >
              {t('Exporter en CSV', 'Export CSV')}
            </a>
          </div>
        </aside>
        <motion.article
          id="analysis"
          tabIndex={-1}
          className="dashboard-analysis"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div aria-live="polite" aria-atomic="true">
            <p className="details-meta">
              {t('Jours ', 'Days ')}
              {29 - period}–28 {t('par rapport aux jours ', 'vs days ')}
              {29 - period * 2}–{28 - period}
            </p>
            <dl className="payment-kpis">
              {(
                [
                  ['attempts', t('Tentatives', 'Attempts'), current.attempts, prior.attempts],
                  ['success', t('Réussites', 'Successful'), current.success, prior.success],
                  ['failed', t('Échecs', 'Failed'), current.failed, prior.failed],
                  ['rate', t('Taux de réussite', 'Success rate'), rate(current), rate(prior)],
                ] as const
              ).map(([key, title, value, previousValue]) => (
                <div key={key}>
                  <dt>{title}</dt>
                  <dd data-stat={key}>{key === 'rate' ? percent(value) : integer(value)}</dd>
                  <dd>{signed(value - previousValue, key === 'rate')}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Trend key={selection + 'trend' + resetId} selected={selected} previous={previous} />
          <Findings
            pick={pick}
            setPick={setPick}
            selected={selected}
            previous={previous}
            onFilter={focusSegment}
          />
          <details className="dashboard-method">
            <summary>{t('Données et méthode de calcul', 'Data and calculations')}</summary>
            <p>
              {t(
                'Les données sont générées pour cet exercice. Chaque tentative aboutit à une réussite ou à un échec associé à un seul motif. Le taux de réussite divise le nombre de paiements réussis par le total des tentatives.',
                'All data was generated for this exercise. Each attempt either succeeds or fails for one reason. The success rate is the number of successful payments divided by all attempts.',
              )}
            </p>
            <p>
              {t(
                'Les écarts comparent la sélection aux 7 ou 14 jours précédents. Le taux varie en points de pourcentage. Les barres classent les motifs par nombre d’échecs. L’analyse retient le couple marché et réseau le plus touché en volume pour le motif choisi.',
                'Changes compare the selection with the preceding 7 or 14 days. Rate differences are in percentage points. Bars rank causes by failure count. The analysis highlights the market and network with the most failures for the selected cause.',
              )}
            </p>
            <p>
              {t(
                'Le CSV contient les deux périodes filtrées, avec une ligne par jour, marché et réseau. Vous pouvez refaire les calculs dans Excel ou Google Sheets.',
                'The CSV includes both filtered periods, with one row per day, market and network. You can reproduce the calculations in Excel or Google Sheets.',
              )}
            </p>
          </details>
          <Priorities />
          <a className="dash-link" href={localize('/#work')}>
            {t('Toutes les réalisations', 'All projects')}
          </a>
        </motion.article>
      </div>
    </main>
  )
}

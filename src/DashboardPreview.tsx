import { dailyRates, filterRows } from './paymentData'

export function DashboardPreview() {
  const daily = dailyRates(filterRows(14, 'all', 'all'))
  const points = daily.map(({ rate }, i) => [i * 20 + 2, 8 + (98 - rate) * 12].join(',')).join(' ')
  return (
    <svg viewBox="0 0 264 90" width="264" height="90" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mini-area" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".14" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path stroke="var(--line)" d="M0 12h264M0 47h264M0 82h264" strokeDasharray="4 4" />
      <polygon points={'2,88 ' + points + ' 262,88'} fill="url(#mini-area)" />
      <polyline
        points={points}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

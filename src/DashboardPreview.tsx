import { motion, useReducedMotion } from 'motion/react'
import { localize, t } from './locale'
import { dailyRates, filterRows } from './paymentData'

export function DashboardPreview() {
  const reduced = useReducedMotion()
  const daily = dailyRates(filterRows(14, 'all', 'all'))
  const points = daily.map(({ rate }, i) => [i * 20 + 2, 8 + (98 - rate) * 12].join(',')).join(' ')
  return (
    <motion.a
      className="dashboard-link ruled"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', duration: 0.5, bounce: 0 }}
      href={localize('/tableau-de-bord')}
    >
      <div>
        <p className="eyebrow">
          {t('Projet personnel · Données fictives', 'Personal project · Simulated data')}
        </p>
        <h3>
          {t(
            'Pourquoi le taux de réussite a-t-il baissé ?',
            'Which network drove the drop in payment success?',
          )}
        </h3>
        <p className="body-copy secondary">
          {t(
            'Filtrez les paiements par marché et par réseau, puis comparez les causes d’échec.',
            'Filter payments by market and network, then compare the causes of failure.',
          )}
        </p>
        <span className="role-case">{t('Explorer le tableau de bord', 'Explore the dashboard')}</span>
      </div>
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
    </motion.a>
  )
}

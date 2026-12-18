import { useState } from 'react'
import { t } from './locale'

const transferDates = [
  { label: t('Avant', 'Before'), day: t('La veille', 'Day before'), rate: 'previous' },
  { label: t('Jour J', 'Day 1'), day: t('Date d’effet', 'Effective date'), rate: 'current' },
  { label: t('Après', 'After'), day: t('Le lendemain', 'Day after'), rate: 'current' },
] as const
const rates = { previous: t('Ancien tarif', 'Old rate'), current: t('Nouveau tarif', 'New rate') }

export function PricingLab() {
  const [index, chooseDay] = useState(1)
  const [adjusted, setAdjusted] = useState(false)
  const transfer = transferDates[index]
  // Fictional amendment. Only the first transfer after the change was mispriced.
  const billed = index === 1 && !adjusted ? 'previous' : transfer.rate
  const matches = billed === transfer.rate
  const explanation = [
    t(
      'Le virement précède la date d’effet de l’avenant. L’ancien tarif reste applicable à cette opération.',
      'The transfer predates the amendment. The previous rate still applies to this transaction.',
    ),
    adjusted
      ? t(
          'Le virement est maintenant au tarif convenu. La régularisation ne change pas les frais du virement de la veille.',
          'The transfer now uses the agreed rate. The adjustment leaves the previous day’s fees unchanged.',
        )
      : t(
          'L’ancien tarif a été appliqué le jour du changement. Il faut recalculer les frais au nouveau taux et régulariser la différence.',
          'The old rate was applied on the effective date. Recalculate the fee at the new rate and adjust the difference.',
        ),
    t(
      'Le nouveau tarif est bien appliqué. Si on vérifiait uniquement ce virement, on passerait à côté de l’erreur du jour J.',
      'The new rate applies correctly. Checking this transfer alone would miss an error on the effective date.',
    ),
  ]
  return (
    <section id="simulation" className="pricing-lab evidence" aria-labelledby="pricing-title">
      <p className="details-label">{t('Démonstration · Exemple fictif', 'Demo · Fictional example')}</p>
      <h2 id="pricing-title">
        {t('Quel tarif appliquer au virement\u202f?', 'Which rate applies to the transfer?')}
      </h2>
      <p>
        {t(
          'Un avenant entre en vigueur le jour J. Vérifiez les frais de trois virements effectués la veille, le jour même et le lendemain.',
          'A contract amendment takes effect on day 1. Check a transfer made the day before, one on the effective date and one the day after.',
        )}
      </p>
      <div role="group" className="test-choices" aria-label={t('Jour du virement', 'Transfer date')}>
        {transferDates.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            data-pricing={i}
            aria-pressed={i === index}
            onClick={() => chooseDay(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="status" aria-live="polite" aria-atomic="true">
        <dl className="test-facts">
          <div>
            <dt className="details-meta">{t('Virement', 'Transfer')}</dt>
            <dd>{transfer.day}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Tarif prévu', 'Expected rate')}</dt>
            <dd>{rates[transfer.rate]}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Tarif appliqué', 'Billed rate')}</dt>
            <dd>{rates[billed]}</dd>
          </div>
        </dl>
        <h3>
          {!matches
            ? t('Écart à régulariser', 'Adjustment needed')
            : index === 1
              ? t('Frais régularisés', 'Fees adjusted')
              : t('Tarif conforme', 'Correct rate')}
        </h3>
        <p>{explanation[index]}</p>
      </div>
      {index === 1 && (
        <button className="try-case" type="button" onClick={() => setAdjusted((current) => !current)}>
          {adjusted
            ? t('Rejouer l’exemple', 'Reset the example')
            : t('Simuler la régularisation', 'Simulate the adjustment')}
        </button>
      )}
    </section>
  )
}

const sampleChecks = [
  [
    t('Aucun versement', 'No payment'),
    t(
      'L’échéance reste ouverte et le solde ne change pas.',
      'The instalment stays open and the balance stays the same.',
    ),
  ],
  [
    t('Versement partiel', 'Partial payment'),
    t(
      'Le solde diminue. L’échéance reste ouverte tant qu’un montant est dû.',
      'The outstanding balance falls. The instalment remains open while a balance is due.',
    ),
  ],
  [
    t('Versement du solde', 'Final payment'),
    t(
      'Le solde passe à zéro et l’échéance est marquée comme réglée.',
      'The balance reaches zero and the instalment is marked as paid.',
    ),
  ],
]

export function SigmaChecks() {
  return (
    <section id="tests" className="evidence" aria-labelledby="sigma-title">
      <p className="details-label">
        {t('Exercice fictif · Microcrédit', 'Illustrative exercise · Microloans')}
      </p>
      <h2 id="sigma-title">
        {t('Quand clôturer une échéance\u202f?', 'When should an instalment be closed?')}
      </h2>
      <p>
        {t(
          'Pour illustrer ma démarche, voici une règle fictive. L’application ne doit marquer une échéance comme réglée que lorsque son solde atteint zéro.',
          'Here’s a fictional rule to illustrate my approach. The application should mark an instalment as paid only when the balance reaches zero.',
        )}
      </p>
      <h3>{t('Trois cas de test', 'Three test cases')}</h3>
      <dl className="measure-list">
        {sampleChecks.map(([label, result]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{result}</dd>
          </div>
        ))}
      </dl>
      <p>
        {t(
          'Si un paiement partiel clôturait l’échéance, je montrerais aux développeurs le solde restant, le statut affiché et le statut attendu. Après correction, je rejouerais les trois cas.',
          'If a partial payment closed the instalment, I’d show developers the remaining balance, the displayed status and the expected status. I’d rerun all three cases after the fix.',
        )}
      </p>
    </section>
  )
}

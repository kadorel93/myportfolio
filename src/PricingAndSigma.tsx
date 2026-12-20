import { useState } from 'react'
import { t } from './locale'

const transferDates = [
  {
    label: t('Avant', 'Before', 'Antes', 'Antes'),
    day: t('La veille', 'Day before', 'Día anterior', 'Dia anterior'),
    rate: 'previous',
  },
  {
    label: t('Jour J', 'Day 1', 'Día 1', 'Dia 1'),
    day: t('Date d’effet', 'Effective date', 'Entrada en vigor', 'Início da vigência'),
    rate: 'current',
  },
  {
    label: t('Après', 'After', 'Después', 'Depois'),
    day: t('Le lendemain', 'Day after', 'Día siguiente', 'Dia seguinte'),
    rate: 'current',
  },
] as const
const rates = {
  previous: t('Ancien tarif', 'Old rate', 'Comisión anterior', 'Tarifa anterior'),
  current: t('Nouveau tarif', 'New rate', 'Nueva comisión', 'Nova tarifa'),
}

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
      'La transferencia se hizo antes de que entrara en vigor la modificación del contrato. A esta operación se le aplica la comisión anterior.',
      'A transferência ocorreu antes da entrada em vigor do aditivo contratual. A tarifa anterior ainda se aplica a essa operação.',
    ),
    adjusted
      ? t(
          'Le virement est maintenant au tarif convenu. La régularisation ne change pas les frais du virement de la veille.',
          'The transfer now uses the agreed rate. The adjustment leaves the previous day’s fees unchanged.',
          'La transferencia ya tiene la comisión acordada. El ajuste no modifica la comisión de la transferencia del día anterior.',
          'A transferência agora usa a tarifa acordada. O ajuste não altera a tarifa da transferência do dia anterior.',
        )
      : t(
          'L’ancien tarif a été appliqué le jour du changement. Il faut recalculer les frais au nouveau taux et régulariser la différence.',
          'The old rate was applied on the effective date. Recalculate the fee at the new rate and adjust the difference.',
          'El día del cambio se cobró la comisión anterior. Hay que recalcular el importe con la nueva comisión y compensar la diferencia.',
          'A tarifa anterior foi cobrada no dia da mudança. É preciso recalcular o valor com a nova tarifa e ajustar a diferença.',
        ),
    t(
      'Le nouveau tarif est bien appliqué. Si on vérifiait uniquement ce virement, on passerait à côté de l’erreur du jour J.',
      'The new rate applies correctly. Checking this transfer alone would miss an error on the effective date.',
      'La nueva comisión se aplicó correctamente. Si solo revisáramos esta transferencia, pasaría inadvertido el error del día 1.',
      'A nova tarifa foi aplicada corretamente. Se verificássemos apenas essa transferência, o erro do dia 1 passaria despercebido.',
    ),
  ]
  return (
    <section id="simulation" className="pricing-lab evidence" aria-labelledby="pricing-title">
      <p className="details-label">
        {t(
          'Démonstration · Exemple fictif',
          'Demo · Fictional example',
          'Demostración · Ejemplo ficticio',
          'Demonstração · Exemplo fictício',
        )}
      </p>
      <h2 id="pricing-title">
        {t(
          'Quel tarif appliquer au virement\u202f?',
          'Which rate applies to the transfer?',
          '¿Qué comisión se aplica a la transferencia?',
          'Qual tarifa se aplica à transferência?',
        )}
      </h2>
      <p>
        {t(
          'Un avenant entre en vigueur le jour J. Vérifiez les frais de trois virements effectués la veille, le jour même et le lendemain.',
          'A contract amendment takes effect on day 1. Check a transfer made the day before, one on the effective date and one the day after.',
          'Una modificación del contrato entra en vigor el día 1. Revisa las comisiones de tres transferencias realizadas el día anterior, el mismo día y el día siguiente.',
          'Um aditivo contratual entra em vigor no dia 1. Confira as tarifas de três transferências feitas no dia anterior, no dia da mudança e no dia seguinte.',
        )}
      </p>
      <div role="group" className="test-choices" aria-label={t(
        'Jour du virement',
        'Transfer date',
        'Fecha de la transferencia',
        'Data da transferência',
      )}>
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
            <dt className="details-meta">{t('Virement', 'Transfer', 'Transferencia', 'Transferência')}</dt>
            <dd>{transfer.day}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Tarif prévu', 'Expected rate', 'Comisión prevista', 'Tarifa prevista')}</dt>
            <dd>{rates[transfer.rate]}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Tarif appliqué', 'Billed rate', 'Comisión cobrada', 'Tarifa cobrada')}</dt>
            <dd>{rates[billed]}</dd>
          </div>
        </dl>
        <h3>
          {!matches
            ? t(
                'Écart à régulariser',
                'Adjustment needed',
                'Diferencia por ajustar',
                'Diferença a ajustar',
              )
            : index === 1
              ? t('Frais régularisés', 'Fees adjusted', 'Comisión ajustada', 'Tarifa ajustada')
              : t('Tarif conforme', 'Correct rate', 'Comisión correcta', 'Tarifa correta')}
        </h3>
        <p>{explanation[index]}</p>
      </div>
      {index === 1 && (
        <button className="try-case" type="button" onClick={() => setAdjusted((current) => !current)}>
          {adjusted
            ? t(
                'Rejouer l’exemple',
                'Reset the example',
                'Reiniciar el ejemplo',
                'Reiniciar o exemplo',
              )
            : t(
                'Simuler la régularisation',
                'Simulate the adjustment',
                'Simular el ajuste',
                'Simular o ajuste',
              )}
        </button>
      )}
    </section>
  )
}

const sampleChecks = [
  [
    t('Aucun versement', 'No payment', 'Sin pago', 'Sem pagamento'),
    t(
      'L’échéance reste ouverte et le solde ne change pas.',
      'The instalment stays open and the balance stays the same.',
      'La cuota sigue pendiente y el saldo no cambia.',
      'A parcela continua em aberto e o saldo não muda.',
    ),
  ],
  [
    t('Versement partiel', 'Partial payment', 'Pago parcial', 'Pagamento parcial'),
    t(
      'Le solde diminue. L’échéance reste ouverte tant qu’un montant est dû.',
      'The outstanding balance falls. The instalment remains open while a balance is due.',
      'El saldo disminuye. La cuota sigue pendiente mientras quede un importe por pagar.',
      'O saldo devedor diminui. A parcela continua em aberto enquanto houver valor a pagar.',
    ),
  ],
  [
    t('Versement du solde', 'Final payment', 'Pago del saldo', 'Pagamento do saldo'),
    t(
      'Le solde passe à zéro et l’échéance est marquée comme réglée.',
      'The balance reaches zero and the instalment is marked as paid.',
      'El saldo se reduce a cero y la cuota se marca como pagada.',
      'O saldo chega a zero e a parcela é marcada como paga.',
    ),
  ],
]

export function SigmaChecks() {
  return (
    <section id="tests" className="evidence" aria-labelledby="sigma-title">
      <p className="details-label">
        {t(
          'Exercice fictif · Microcrédit',
          'Illustrative exercise · Microloans',
          'Ejercicio ficticio · Microcrédito',
          'Exercício fictício · Microcrédito',
        )}
      </p>
      <h2 id="sigma-title">
        {t(
          'Quand clôturer une échéance\u202f?',
          'When should an instalment be closed?',
          '¿Cuándo se considera pagada una cuota?',
          'Quando considerar uma parcela quitada?',
        )}
      </h2>
      <p>
        {t(
          'Pour illustrer ma démarche, voici une règle fictive. L’application ne doit marquer une échéance comme réglée que lorsque son solde atteint zéro.',
          'Here’s a fictional rule to illustrate my approach. The application should mark an instalment as paid only when the balance reaches zero.',
          'Esta regla ficticia ilustra mi método. La aplicación solo debe marcar una cuota como pagada cuando el saldo llegue a cero.',
          'Esta regra fictícia ilustra meu método. O aplicativo só deve marcar uma parcela como paga quando o saldo chegar a zero.',
        )}
      </p>
      <h3>{t('Trois cas de test', 'Three test cases', 'Tres casos de prueba', 'Três casos de teste')}</h3>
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
          'Si un pago parcial diera por pagada la cuota, mostraría al equipo de desarrollo el saldo pendiente, el estado que aparece en pantalla y el esperado. Tras la corrección, repetiría las tres pruebas.',
          'Se um pagamento parcial quitasse a parcela, mostraria à equipe de desenvolvimento o saldo devedor, o status exibido e o esperado. Depois da correção, repetiria os três testes.',
        )}
      </p>
    </section>
  )
}

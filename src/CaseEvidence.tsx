import { useState } from 'react'
import { t, localize } from './locale'
import './CaseEvidence.css'

const cases = [
  {
    name: t('Écart', 'Mismatch'),
    prefix: 'PX-A',
    expected: t('Réseau A', 'Network A'),
    selected: t('Réseau B', 'Network B'),
    verdict: t('Vérifier la règle', 'Check the rule'),
    next: t(
      'Le réseau choisi diffère du réseau attendu. Je transmettrais le préfixe, les deux réseaux et les étapes du test aux développeurs. Après correction, le même test doit sélectionner le réseau A.',
      'The selected network differs from the expected one. I’d send engineering the prefix, both networks and the steps to reproduce the issue. After the fix, the same test should select network A.',
    ),
  },
  {
    name: t('Conforme', 'Match'),
    prefix: 'PX-C',
    expected: t('Réseau C', 'Network C'),
    selected: t('Réseau C', 'Network C'),
    verdict: t('Conserver la règle', 'Keep the rule'),
    next: t(
      'Le réseau est le bon. Si le paiement échoue, je vérifierais la réponse de l’opérateur. Après une mise à jour, je rejouerais ce cas pour vérifier que le routage fonctionne toujours.',
      'The networks match. If the payment fails, I’d check the provider’s response. After an update, I’d run this case again to make sure the route still works.',
    ),
  },
  {
    name: t('Inconnu', 'Unknown'),
    prefix: 'PX-X',
    expected: t('Non référencé', 'Not listed'),
    selected: t('Aucun', 'None'),
    verdict: t('Confirmer le réseau', 'Confirm the network'),
    next: t(
      'Le préfixe manque dans le relevé. Je demanderais confirmation à l’opérateur avant toute modification. Le test doit vérifier qu’aucun réseau n’est choisi par défaut.',
      'The prefix is missing from the reference list. I’d confirm it with the provider before making changes. The test should verify that no network is selected by default.',
    ),
  },
]

export function RoutingLab() {
  const [active, setActive] = useState(0)
  const scenario = cases[active]
  return (
    <section id="simulation" className="routing-lab evidence" aria-labelledby="lab-title">
      <p className="details-label">{t('Démonstration · Données fictives', 'Demo · Fictional data')}</p>
      <h2 id="lab-title">{t('Tester une règle de routage', 'Test a routing rule')}</h2>
      <p>
        {t(
          'Choisissez un scénario pour comparer le relevé de préfixes au réseau choisi lors du paiement.',
          'Select a scenario to compare the prefix reference with the network chosen for the payment.',
        )}
      </p>
      <div className="test-choices" role="group" aria-label={t('Scénarios de test', 'Test scenarios')}>
        {cases.map((c, i) => (
          <button
            type="button"
            key={c.prefix}
            data-case={i}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div role="status" aria-live="polite" aria-atomic="true">
        <dl className="test-facts">
          <div>
            <dt className="details-meta">{t('Préfixe', 'Prefix')}</dt>
            <dd>{scenario.prefix}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Réseau attendu', 'Expected network')}</dt>
            <dd>{scenario.expected}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Réseau choisi', 'Selected network')}</dt>
            <dd>{scenario.selected}</dd>
          </div>
        </dl>
        <h3>{scenario.verdict}</h3>
        <p>{scenario.next}</p>
      </div>
    </section>
  )
}

const priorities = [
  [
    t('Paiements bloqués', 'Payments blocked'),
    t(
      'Plusieurs entreprises touchées par le même préfixe, sans solution de repli.',
      'Several businesses affected by the same prefix with no alternative route.',
    ),
    t(
      'Alerter immédiatement l’équipe technique et informer les entreprises concernées.',
      'Alert engineering immediately and update the businesses affected.',
    ),
  ],
  [
    t('Échec isolé', 'Single failure'),
    t(
      'Un seul signalement, sans erreur de routage confirmée.',
      'One report with no confirmed routing error.',
    ),
    t(
      'Reproduire le cas et vérifier la réponse de l’opérateur avant de demander un correctif.',
      'Reproduce the issue and check the provider’s response before requesting a fix.',
    ),
  ],
  [
    t('Erreur récurrente', 'Recurring issue'),
    t(
      'De nouveaux préfixes manquent régulièrement dans le relevé.',
      'New prefixes repeatedly go missing from the reference list.',
    ),
    t(
      'Proposer à l’équipe produit un contrôle des nouveaux préfixes avant chaque mise à jour.',
      'Ask the product team to add a check for new prefixes before each release.',
    ),
  ],
]

const measures = [
  [
    t('Taux d’erreur de routage', 'Routing error rate'),
    t(
      'Échecs de routage confirmés divisés par le nombre de tentatives, par préfixe et par réseau.',
      'Confirmed routing failures divided by total attempts, by prefix and network.',
    ),
  ],
  [
    t('Réclamations pour 1 000 tentatives', 'Complaints per 1,000 attempts'),
    t(
      'Réclamations liées au routage, sans doublons, rapportées au volume de paiements tentés.',
      'Unique routing complaints relative to the number of payment attempts.',
    ),
  ],
  [
    t('Risque de régression', 'Regression risk'),
    t(
      'Préfixes auparavant fonctionnels pour lesquels le réseau sélectionné a changé de façon inattendue.',
      'Previously working prefixes for which the selected network changed unexpectedly.',
    ),
  ],
]

export function RoutingDecision() {
  return (
    <>
      <section className="evidence-grid" aria-labelledby="priority-title">
        <h2 id="priority-title">
          {t('Comment je prioriserais les incidents', 'How I’d prioritize incidents')}
        </h2>
        <p>
          {t(
            'Je regarderais d’abord si une entreprise peut encore payer, puis combien de clients sont concernés et si le problème se répète.',
            'I’d first check whether a business can still make payments, then how many customers are affected and whether the issue recurs.',
          )}
        </p>
        <table>
          <thead>
            <tr>
              {[
                t('Situation', 'Issue'),
                t('Signal', 'Evidence'),
                t('Décision proposée', 'Proposed action'),
              ].map((v) => (
                <th scope="col" key={v}>
                  {v}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {priorities.map(([name, evidence, action]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{evidence}</td>
                <td>{action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="evidence-grid" aria-labelledby="measurement-title">
        <h2 id="measurement-title">
          {t('Comment je mesurerais l’effet du correctif', 'How I’d measure the effect of the fix')}
        </h2>
        <p>
          {t(
            'Je comparerais les quatre semaines avant et après le déploiement sur chaque marché. Je suivrais les préfixes corrigés et les autres séparément pour distinguer l’effet du correctif d’une panne générale de l’opérateur.',
            'I’d compare the four weeks before and after rollout in each market. I’d track updated and unchanged prefixes separately to distinguish the effect of the fix from a wider provider outage.',
          )}
        </p>
        <dl className="measure-list">
          {measures.map(([name, definition]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{definition}</dd>
            </div>
          ))}
        </dl>
        <div className="case-download">
          <a href={localize('/tableau-de-bord')}>
            {t('Comparer les taux de réussite par réseau', 'Compare success rates by network')}
          </a>
          <span className="details-meta">
            {t('Tableau de bord · Données fictives', 'Dashboard · Simulated data')}
          </span>
        </div>
        <div className="case-download">
          <a href={t('/workbooks/routing-fr.xlsx', '/workbooks/routing-en.xlsx')} download>
            {t('Télécharger le suivi des incidents', 'Download the incident tracker')}{' '}
            <span aria-hidden="true">↓</span>
          </a>
          <span className="details-meta">
            {t(
              'Excel · Données fictives · Formules et plan de test',
              'Excel · Fictional data · Formulas and test plan',
            )}
          </span>
        </div>
      </section>
    </>
  )
}

const approvalTests = [
  {
    label: t('1 validation', '1 approval'),
    expected: ['09:12'],
    receipt: ['09:12'],
    verdict: t(
      'La validation et son heure figurent sur le reçu.',
      'The receipt shows the approval and its timestamp.',
    ),
  },
  {
    label: t('2 validations', '2 approvals'),
    expected: ['09:12', '10:05'],
    receipt: ['09:12', '10:05'],
    verdict: t(
      'Les deux validations sont distinctes. On peut reconstituer leur ordre.',
      'The two approvals are distinct and their order can be reconstructed.',
    ),
  },
  {
    label: t('Heure erronée', 'Wrong time'),
    expected: ['09:12', '10:05'],
    receipt: ['10:05', '10:05'],
    verdict: t(
      'La première validation reprend l’heure de la seconde. Je signalerais cet écart et rejouerais les trois tests après correction.',
      'The first approval repeats the second timestamp. I’d report the mismatch and rerun all three tests after the fix.',
    ),
  },
]

export function ReceiptTicket() {
  const [index, setIndex] = useState(1)
  const test = approvalTests[index]
  const passed = test.receipt.every((value, i) => value === test.expected[i])
  const display = (time: string) => t('12 mai · ', 'May 12 · ') + time
  return (
    <section id="spec" className="evidence receipt-spec" aria-labelledby="ticket-title">
      <p className="details-label">
        {t('Spécification fonctionnelle reconstituée', 'Reconstructed functional specification')}
      </p>
      <h2 id="ticket-title">
        {t('Horodater chaque validation du paiement', 'Timestamp each payment approval')}
      </h2>
      <p>
        {t(
          'J’ai reformulé ici le besoin à partir du correctif livré. Les exemples de test sont fictifs et ne contiennent aucune donnée client.',
          'I reconstructed this requirement from the released fix. The test cases are fictional and contain no customer data.',
        )}
      </p>
      <dl className="measure-list">
        <div>
          <dt>{t('Besoin', 'User need')}</dt>
          <dd>
            {t(
              'Une personne chargée de contrôler un paiement doit pouvoir retrouver sur le reçu quand chaque validation a eu lieu.',
              'A person reviewing a payment needs to see when each approval occurred on the receipt.',
            )}
          </dd>
        </div>
        <div>
          <dt>{t('Règle fonctionnelle', 'Functional rule')}</dt>
          <dd>
            {t(
              'Associer chaque validation à sa date et à son heure, même lorsque plusieurs validations ont lieu le même jour.',
              'Show the date and time of each approval, even when multiple approvals occur on the same day.',
            )}
          </dd>
        </div>
        <div>
          <dt>{t('Critère d’acceptation', 'Acceptance criterion')}</dt>
          <dd>
            {t(
              'Pour chaque validation, la date et l’heure affichées doivent correspondre à celles enregistrées pour cette étape.',
              'Each date and time on the receipt must match the corresponding recorded approval event.',
            )}
          </dd>
        </div>
      </dl>
      <h3>{t('Tester le critère', 'Test the criterion')}</h3>
      <div className="test-choices" role="group" aria-label={t('Scénarios du reçu', 'Receipt test cases')}>
        {approvalTests.map(({ label }, i) => (
          <button key={label} data-approval={i} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <div role="status" aria-live="polite" aria-atomic="true">
        <dl className="test-facts">
          <div>
            <dt className="details-meta">{t('Résultat', 'Result')}</dt>
            <dd>{passed ? t('Conforme', 'Pass') : t('Écart', 'Fail')}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Validations', 'Approvals')}</dt>
            <dd>
              {test.expected.map((v, i) => (
                <span key={i}>{display(v)}</span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="details-meta">{t('Reçu', 'Receipt')}</dt>
            <dd>
              {test.receipt.map((v, i) => (
                <span key={i} className={v === test.expected[i] ? '' : 'mismatch'}>
                  {display(v)}
                </span>
              ))}
            </dd>
          </div>
        </dl>
        <p>{test.verdict}</p>
      </div>
    </section>
  )
}

export function SupportMap() {
  return (
    <section className="evidence" aria-labelledby="process-title">
      <p className="details-label">
        {t('BPMN · Exemple simplifié et reconstitué', 'BPMN · Simplified illustrative workflow')}
      </p>
      <h2 id="process-title">{t('Suivre un premier paiement', 'Tracking a first payment')}</h2>
      <svg
        viewBox="0 0 352 280"
        className="workflow"
        role="img"
        aria-label={t(
          'À réception d’une demande, vérifier si le compte est actif. Si oui, contrôler le paiement. Sinon, revoir l’activation.',
          'On receiving a request, check if the account is active. If it is, check the payment. Otherwise, review activation.',
        )}
      >
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path fill="var(--secondary)" d="M0 0L8 4 0 8Z" />
          </marker>
        </defs>
        <g fill="none" stroke="var(--secondary)" strokeWidth="1.4" markerEnd="url(#flow-arrow)">
          <path d="M176 24V44" />
          <path d="M176 86V108" />
          <path d="M155 129H84V170" />
          <path d="M197 129H268V170" />
          <path d="M84 225V245" />
          <path d="M268 225V245" />
        </g>
        <g stroke="var(--accent)" fill="none" strokeWidth="1.5">
          <circle cx="176" cy="14" r="10" />
          <rect x="87" y="44" width="178" height="42" rx="7" />
          <path d="M176 108l21 21-21 21-21-21Z M169 122l14 14m0-14-14 14" />
          <rect x="5" y="170" width="158" height="55" rx="7" />
          <rect x="189" y="170" width="158" height="55" rx="7" />
          <circle cx="84" cy="257" r="10" strokeWidth="4" />
          <circle cx="268" cy="257" r="10" strokeWidth="4" />
        </g>
        <g textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="500">
          <text x="193" y="19" textAnchor="start">
            {t('Demande reçue', 'Request received')}
          </text>
          <text x="176" y="70">
            {t('Vérifier l’activation', 'Check activation')}
          </text>
          <text x="75" y="120">
            {t('Compte actif ?', 'Account active?')}
          </text>
          <text x="56" y="155">
            {t('Oui', 'Yes')}
          </text>
          <text x="304" y="155">
            {t('Non', 'No')}
          </text>
          <text x="84" y="193">
            {t('Contrôler le', 'Check the')}
          </text>
          <text x="84" y="212">
            {t('premier paiement', 'first payment')}
          </text>
          <text x="268" y="193">
            {t('Identifier l’étape', 'Find the missing')}
          </text>
          <text x="268" y="212">
            {t('manquante', 'activation step')}
          </text>
        </g>
      </svg>
      <dl className="measure-list">
        <div>
          <dt>{t('Oui', 'Yes')}</dt>
          <dd>
            {t(
              'Vérifier le statut du premier paiement et rechercher un éventuel motif de rejet.',
              'Check the first payment’s status and look for a rejection reason.',
            )}
          </dd>
        </div>
        <div>
          <dt>{t('Non', 'No')}</dt>
          <dd>
            {t(
              'Identifier l’étape manquante et convenir avec le client du prochain suivi.',
              'Identify the missing step and agree on the next follow-up with the customer.',
            )}
          </dd>
        </div>
      </dl>
    </section>
  )
}

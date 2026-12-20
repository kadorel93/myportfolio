import { useState } from 'react'
import { lang, t, localize } from './locale'
import './CaseEvidence.css'

const cases = [
  {
    name: t('Écart', 'Mismatch', 'Diferencia', 'Divergência'),
    prefix: 'PX-A',
    expected: t('Réseau A', 'Network A', 'Red A', 'Rede A'),
    selected: t('Réseau B', 'Network B', 'Red B', 'Rede B'),
    verdict: t('Vérifier la règle', 'Check the rule', 'Revisar la regla', 'Verificar a regra'),
    next: t(
      'Le réseau choisi diffère du réseau attendu. Je transmettrais le préfixe, les deux réseaux et les étapes du test aux développeurs. Après correction, le même test doit sélectionner le réseau A.',
      'The selected network differs from the expected one. I’d send engineering the prefix, both networks and the steps to reproduce the issue. After the fix, the same test should select network A.',
      'La red elegida no coincide con la prevista. Enviaría al equipo de desarrollo el prefijo, las dos redes y los pasos para reproducir el fallo. Tras la corrección, la misma prueba debe seleccionar la red A.',
      'A rede escolhida é diferente da esperada. Enviaria à equipe de desenvolvimento o prefixo, as duas redes e os passos para reproduzir o problema. Após a correção, o mesmo teste deve selecionar a rede A.',
    ),
  },
  {
    name: t('Conforme', 'Match', 'Coincide', 'Correto'),
    prefix: 'PX-C',
    expected: t('Réseau C', 'Network C', 'Red C', 'Rede C'),
    selected: t('Réseau C', 'Network C', 'Red C', 'Rede C'),
    verdict: t('Conserver la règle', 'Keep the rule', 'Mantener la regla', 'Manter a regra'),
    next: t(
      'Le réseau est le bon. Si le paiement échoue, je vérifierais la réponse de l’opérateur. Après une mise à jour, je rejouerais ce cas pour vérifier que le routage fonctionne toujours.',
      'The networks match. If the payment fails, I’d check the provider’s response. After an update, I’d run this case again to make sure the route still works.',
      'La red es la correcta. Si el pago falla, revisaría la respuesta del operador. Tras una actualización, repetiría esta prueba para comprobar que el enrutamiento sigue funcionando.',
      'A rede está correta. Se o pagamento falhasse, verificaria a resposta da operadora. Após uma atualização, repetiria o teste para confirmar que o roteamento continua funcionando.',
    ),
  },
  {
    name: t('Inconnu', 'Unknown', 'Sin datos', 'Sem dados'),
    prefix: 'PX-X',
    expected: t('Non référencé', 'Not listed', 'Sin registrar', 'Sem registro'),
    selected: t('Aucun', 'None', 'Ninguna', 'Nenhuma'),
    verdict: t('Confirmer le réseau', 'Confirm the network', 'Confirmar la red', 'Confirmar a rede'),
    next: t(
      'Le préfixe manque dans le relevé. Je demanderais confirmation à l’opérateur avant toute modification. Le test doit vérifier qu’aucun réseau n’est choisi par défaut.',
      'The prefix is missing from the reference list. I’d confirm it with the provider before making changes. The test should verify that no network is selected by default.',
      'El prefijo no figura en la lista. Lo confirmaría con el operador antes de hacer cambios. La prueba debe verificar que no se elige ninguna red por defecto.',
      'O prefixo não consta na lista. Eu o confirmaria com a operadora antes de fazer alterações. O teste deve verificar se nenhuma rede é selecionada por padrão.',
    ),
  },
]

export function RoutingLab() {
  const [active, setActive] = useState(0)
  const scenario = cases[active]
  return (
    <section id="simulation" className="routing-lab evidence" aria-labelledby="lab-title">
      <p className="details-label">
        {t(
          'Démonstration · Données fictives',
          'Demo · Fictional data',
          'Demostración · Datos ficticios',
          'Demonstração · Dados fictícios',
        )}
      </p>
      <h2 id="lab-title">
        {t(
          'Tester une règle de routage',
          'Test a routing rule',
          'Probar una regla de enrutamiento',
          'Testar uma regra de roteamento',
        )}
      </h2>
      <p>
        {t(
          'Choisissez un scénario pour comparer le relevé de préfixes au réseau choisi lors du paiement.',
          'Select a scenario to compare the prefix reference with the network chosen for the payment.',
          'Elige un escenario para comparar la lista de prefijos con la red seleccionada para el pago.',
          'Escolha um cenário para comparar a lista de prefixos com a rede selecionada para o pagamento.',
        )}
      </p>
      <div className="test-choices" role="group" aria-label={t('Scénarios de test', 'Test scenarios', 'Escenarios de prueba', 'Cenários de teste')}>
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
            <dt className="details-meta">{t('Préfixe', 'Prefix', 'Prefijo', 'Prefixo')}</dt>
            <dd>{scenario.prefix}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Réseau attendu', 'Expected network', 'Red prevista', 'Rede esperada')}</dt>
            <dd>{scenario.expected}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Réseau choisi', 'Selected network', 'Red elegida', 'Rede escolhida')}</dt>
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
    t('Paiements bloqués', 'Payments blocked', 'Pagos bloqueados', 'Pagamentos bloqueados'),
    t(
      'Plusieurs entreprises touchées par le même préfixe, sans solution de repli.',
      'Several businesses affected by the same prefix with no alternative route.',
      'El mismo prefijo afecta a varias empresas y no hay una ruta alternativa.',
      'O mesmo prefixo afeta várias empresas e não há rota alternativa.',
    ),
    t(
      'Alerter immédiatement l’équipe technique et informer les entreprises concernées.',
      'Alert engineering immediately and update the businesses affected.',
      'Avisar de inmediato al equipo técnico e informar a las empresas afectadas.',
      'Acionar a equipe técnica imediatamente e informar as empresas afetadas.',
    ),
  ],
  [
    t('Échec isolé', 'Single failure', 'Fallo aislado', 'Falha isolada'),
    t(
      'Un seul signalement, sans erreur de routage confirmée.',
      'One report with no confirmed routing error.',
      'Un solo aviso sin error de enrutamiento confirmado.',
      'Há apenas um relato e o erro de roteamento não foi confirmado.',
    ),
    t(
      'Reproduire le cas et vérifier la réponse de l’opérateur avant de demander un correctif.',
      'Reproduce the issue and check the provider’s response before requesting a fix.',
      'Reproducir el fallo y comprobar la respuesta del operador antes de solicitar una corrección.',
      'Reproduzir a falha e verificar a resposta da operadora antes de pedir uma correção.',
    ),
  ],
  [
    t('Erreur récurrente', 'Recurring issue', 'Error recurrente', 'Erro recorrente'),
    t(
      'De nouveaux préfixes manquent régulièrement dans le relevé.',
      'New prefixes repeatedly go missing from the reference list.',
      'A menudo faltan prefijos nuevos en la lista.',
      'Novos prefixos ficam de fora da lista com frequência.',
    ),
    t(
      'Proposer à l’équipe produit un contrôle des nouveaux préfixes avant chaque mise à jour.',
      'Ask the product team to add a check for new prefixes before each release.',
      'Proponer al equipo de producto que compruebe los nuevos prefijos antes de cada actualización.',
      'Propor à equipe de produto que verifique os novos prefixos antes de cada atualização.',
    ),
  ],
]

const measures = [
  [
    t(
      'Taux d’erreur de routage',
      'Routing error rate',
      'Tasa de errores de enrutamiento',
      'Taxa de erro de roteamento',
    ),
    t(
      'Échecs de routage confirmés divisés par le nombre de tentatives, par préfixe et par réseau.',
      'Confirmed routing failures divided by total attempts, by prefix and network.',
      'Errores de enrutamiento confirmados divididos por el total de intentos, por prefijo y por red.',
      'Falhas de roteamento confirmadas divididas pelo total de tentativas, por prefixo e por rede.',
    ),
  ],
  [
    t(
      'Réclamations pour 1 000 tentatives',
      'Complaints per 1,000 attempts',
      'Reclamaciones por cada 1 000 intentos',
      'Reclamações por mil tentativas',
    ),
    t(
      'Réclamations liées au routage, sans doublons, rapportées au volume de paiements tentés.',
      'Unique routing complaints relative to the number of payment attempts.',
      'Reclamaciones de enrutamiento sin duplicados en relación con el número de intentos de pago.',
      'Reclamações de roteamento sem duplicidade em relação ao número de tentativas de pagamento.',
    ),
  ],
  [
    t('Risque de régression', 'Regression risk', 'Riesgo de regresión', 'Risco de regressão'),
    t(
      'Préfixes auparavant fonctionnels pour lesquels le réseau sélectionné a changé de façon inattendue.',
      'Previously working prefixes for which the selected network changed unexpectedly.',
      'Prefijos que antes funcionaban y para los que la red seleccionada cambió de forma inesperada.',
      'Prefixos que antes funcionavam e para os quais a rede selecionada mudou de forma inesperada.',
    ),
  ],
]

export function RoutingDecision() {
  return (
    <>
      <section className="evidence-grid" aria-labelledby="priority-title">
        <h2 id="priority-title">
          {t(
            'Comment je prioriserais les incidents',
            'How I’d prioritize incidents',
            'Cómo priorizaría los incidentes',
            'Como eu priorizaria os incidentes',
          )}
        </h2>
        <p>
          {t(
            'Je regarderais d’abord si une entreprise peut encore payer, puis combien de clients sont concernés et si le problème se répète.',
            'I’d first check whether a business can still make payments, then how many customers are affected and whether the issue recurs.',
            'Primero comprobaría si la empresa aún puede pagar. Después, cuántos clientes están afectados y si el problema se repite.',
            'Primeiro, verificaria se a empresa ainda consegue fazer pagamentos. Depois, avaliaria quantos clientes foram afetados e se o problema se repete.',
          )}
        </p>
        <table>
          <thead>
            <tr>
              {[
                t('Situation', 'Issue', 'Situación', 'Situação'),
                t('Signal', 'Evidence', 'Indicios', 'Indícios'),
                t('Décision proposée', 'Proposed action', 'Medida propuesta', 'Ação proposta'),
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
          {t(
            'Comment je mesurerais l’effet du correctif',
            'How I’d measure the effect of the fix',
            'Cómo mediría el efecto de la corrección',
            'Como eu mediria o efeito da correção',
          )}
        </h2>
        <p>
          {t(
            'Je comparerais les quatre semaines avant et après le déploiement sur chaque marché. Je suivrais les préfixes corrigés et les autres séparément pour distinguer l’effet du correctif d’une panne générale de l’opérateur.',
            'I’d compare the four weeks before and after rollout in each market. I’d track updated and unchanged prefixes separately to distinguish the effect of the fix from a wider provider outage.',
            'En cada mercado compararía las cuatro semanas anteriores a la implementación con las cuatro posteriores. Analizaría por separado los prefijos corregidos y los que no cambiaron para distinguir el efecto de la corrección de una caída general del operador.',
            'Em cada mercado, compararia as quatro semanas anteriores à implantação com as quatro seguintes. Acompanharia separadamente os prefixos corrigidos e os que não mudaram para distinguir o efeito da correção de uma falha geral da operadora.',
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
            {t(
              'Comparer les taux de réussite par réseau',
              'Compare success rates by network',
              'Comparar tasas de éxito por red',
              'Comparar taxas de sucesso por rede',
            )}
          </a>
          <span className="details-meta">
            {t(
              'Tableau de bord · Données fictives',
              'Dashboard · Simulated data',
              'Panel · Datos simulados',
              'Painel · Dados simulados',
            )}
          </span>
        </div>
        <div className="case-download">
          <a href={`/workbooks/routing-${lang}.xlsx`} download>
            {t(
              'Télécharger le suivi des incidents',
              'Download the incident tracker',
              'Descargar el registro de incidentes',
              'Baixar a planilha de incidentes',
            )}{' '}
            <span aria-hidden="true">↓</span>
          </a>
          <span className="details-meta">
            {t(
              'Excel · Données fictives · Formules et plan de test',
              'Excel · Fictional data · Formulas and test plan',
              'Excel · Datos ficticios · Fórmulas y plan de pruebas',
              'Excel · Dados fictícios · Fórmulas e plano de testes',
            )}
          </span>
        </div>
      </section>
    </>
  )
}

const approvalTests = [
  {
    label: t('1 validation', '1 approval', '1 aprobación', '1 aprovação'),
    expected: ['09:12'],
    receipt: ['09:12'],
    verdict: t(
      'La validation et son heure figurent sur le reçu.',
      'The receipt shows the approval and its timestamp.',
      'El recibo muestra la aprobación y su hora.',
      'O comprovante mostra a aprovação e o horário em que ocorreu.',
    ),
  },
  {
    label: t('2 validations', '2 approvals', '2 aprobaciones', '2 aprovações'),
    expected: ['09:12', '10:05'],
    receipt: ['09:12', '10:05'],
    verdict: t(
      'Les deux validations sont distinctes. On peut reconstituer leur ordre.',
      'The two approvals are distinct and their order can be reconstructed.',
      'Las dos aprobaciones se distinguen y se puede reconstruir su orden.',
      'As duas aprovações são distintas e é possível reconstituir sua ordem.',
    ),
  },
  {
    label: t('Heure erronée', 'Wrong time', 'Hora incorrecta', 'Horário incorreto'),
    expected: ['09:12', '10:05'],
    receipt: ['10:05', '10:05'],
    verdict: t(
      'La première validation reprend l’heure de la seconde. Je signalerais cet écart et rejouerais les trois tests après correction.',
      'The first approval repeats the second timestamp. I’d report the mismatch and rerun all three tests after the fix.',
      'La primera aprobación muestra la hora de la segunda. Informaría de la discrepancia y repetiría las tres pruebas tras la corrección.',
      'A primeira aprovação repete o horário da segunda. Eu comunicaria a divergência e repetiria os três testes após a correção.',
    ),
  },
]

export function ReceiptTicket() {
  const [index, setIndex] = useState(1)
  const test = approvalTests[index]
  const passed = test.receipt.every((value, i) => value === test.expected[i])
  const display = (time: string) => t('12 mai · ', 'May 12 · ', '12 may · ', '12 mai · ') + time
  return (
    <section id="spec" className="evidence receipt-spec" aria-labelledby="ticket-title">
      <p className="details-label">
        {t(
          'Spécification fonctionnelle reconstituée',
          'Reconstructed functional specification',
          'Especificación funcional reconstruida',
          'Especificação funcional reconstituída',
        )}
      </p>
      <h2 id="ticket-title">
        {t(
          'Horodater chaque validation du paiement',
          'Timestamp each payment approval',
          'Registrar la fecha y la hora de cada aprobación del pago',
          'Registrar a data e a hora de cada aprovação do pagamento',
        )}
      </h2>
      <p>
        {t(
          'J’ai reformulé ici le besoin à partir du correctif livré. Les exemples de test sont fictifs et ne contiennent aucune donnée client.',
          'I reconstructed this requirement from the released fix. The test cases are fictional and contain no customer data.',
          'Reconstruí este requisito a partir de la corrección implementada. Los casos de prueba son ficticios y no contienen datos de clientes.',
          'Reconstituí este requisito com base na correção implementada. Os casos de teste são fictícios e não contêm dados de clientes.',
        )}
      </p>
      <dl className="measure-list">
        <div>
          <dt>{t('Besoin', 'User need', 'Necesidad del usuario', 'Necessidade do usuário')}</dt>
          <dd>
            {t(
              'Une personne chargée de contrôler un paiement doit pouvoir retrouver sur le reçu quand chaque validation a eu lieu.',
              'A person reviewing a payment needs to see when each approval occurred on the receipt.',
              'Quien revisa un pago debe poder consultar en el recibo cuándo se produjo cada aprobación.',
              'Quem confere um pagamento precisa ver no comprovante quando ocorreu cada aprovação.',
            )}
          </dd>
        </div>
        <div>
          <dt>{t('Règle fonctionnelle', 'Functional rule', 'Regla funcional', 'Regra funcional')}</dt>
          <dd>
            {t(
              'Associer chaque validation à sa date et à son heure, même lorsque plusieurs validations ont lieu le même jour.',
              'Show the date and time of each approval, even when multiple approvals occur on the same day.',
              'Mostrar la fecha y la hora de cada aprobación, incluso cuando se producen varias el mismo día.',
              'Mostrar a data e a hora de cada aprovação, mesmo quando há várias no mesmo dia.',
            )}
          </dd>
        </div>
        <div>
          <dt>
            {t(
              'Critère d’acceptation',
              'Acceptance criterion',
              'Criterio de aceptación',
              'Critério de aceitação',
            )}
          </dt>
          <dd>
            {t(
              'Pour chaque validation, la date et l’heure affichées doivent correspondre à celles enregistrées pour cette étape.',
              'Each date and time on the receipt must match the corresponding recorded approval event.',
              'La fecha y la hora que figuran en el recibo deben coincidir con las registradas en cada etapa de aprobación.',
              'A data e a hora exibidas no comprovante devem corresponder às registradas em cada etapa de aprovação.',
            )}
          </dd>
        </div>
      </dl>
      <h3>{t('Tester le critère', 'Test the criterion', 'Probar el criterio', 'Testar o critério')}</h3>
      <div className="test-choices" role="group" aria-label={t(
        'Scénarios du reçu',
        'Receipt test cases',
        'Pruebas del recibo',
        'Testes do comprovante',
      )}>
        {approvalTests.map(({ label }, i) => (
          <button key={label} data-approval={i} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <div role="status" aria-live="polite" aria-atomic="true">
        <dl className="test-facts">
          <div>
            <dt className="details-meta">{t('Résultat', 'Result', 'Resultado', 'Resultado')}</dt>
            <dd>{passed ? t('Conforme', 'Pass', 'Correcto', 'Correto') : t('Écart', 'Fail', 'Error', 'Erro')}</dd>
          </div>
          <div>
            <dt className="details-meta">{t('Validations', 'Approvals', 'Aprobaciones', 'Aprovações')}</dt>
            <dd>
              {test.expected.map((v, i) => (
                <span key={i}>{display(v)}</span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="details-meta">{t('Reçu', 'Receipt', 'Recibo', 'Comprovante')}</dt>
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
        {t(
          'BPMN · Exemple simplifié et reconstitué',
          'BPMN · Simplified illustrative workflow',
          'BPMN · Ejemplo simplificado y reconstruido',
          'BPMN · Exemplo simplificado e reconstituído',
        )}
      </p>
      <h2 id="process-title">
        {t(
          'Suivre un premier paiement',
          'Tracking a first payment',
          'Seguimiento del primer pago',
          'Acompanhamento do primeiro pagamento',
        )}
      </h2>
      <svg
        viewBox="0 0 352 280"
        className="workflow"
        role="img"
        aria-label={t(
          'À réception d’une demande, vérifier si le compte est actif. Si oui, contrôler le paiement. Sinon, revoir l’activation.',
          'On receiving a request, check if the account is active. If it is, check the payment. Otherwise, review activation.',
          'Al recibir una solicitud, comprobar si la cuenta está activa. Si lo está, revisar el pago. En caso contrario, revisar la activación.',
          'Ao receber uma solicitação, verificar se a conta está ativa. Se estiver, conferir o pagamento. Caso contrário, revisar a ativação.',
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
            {t('Demande reçue', 'Request received', 'Solicitud recibida', 'Pedido recebido')}
          </text>
          <text x="176" y="70">
            {t(
              'Vérifier l’activation',
              'Check activation',
              'Verificar activación',
              'Verificar ativação',
            )}
          </text>
          <text x="75" y="120">
            {t('Compte actif ?', 'Account active?', '¿Cuenta activa?', 'Conta ativa?')}
          </text>
          <text x="56" y="155">
            {t('Oui', 'Yes', 'Sí', 'Sim')}
          </text>
          <text x="304" y="155">
            {t('Non', 'No', 'No', 'Não')}
          </text>
          <text x="84" y="193">
            {t('Contrôler le', 'Check the', 'Revisar el', 'Conferir o primeiro')}
          </text>
          <text x="84" y="212">
            {t('premier paiement', 'first payment', 'primer pago', 'pagamento')}
          </text>
          <text x="268" y="193">
            {t('Identifier l’étape', 'Find the missing', 'Buscar el paso', 'Identificar a etapa')}
          </text>
          <text x="268" y="212">
            {t('manquante', 'activation step', 'pendiente', 'pendente')}
          </text>
        </g>
      </svg>
      <dl className="measure-list">
        <div>
          <dt>{t('Oui', 'Yes', 'Sí', 'Sim')}</dt>
          <dd>
            {t(
              'Vérifier le statut du premier paiement et rechercher un éventuel motif de rejet.',
              'Check the first payment’s status and look for a rejection reason.',
              'Comprobar el estado del primer pago y buscar el motivo de un posible rechazo.',
              'Verificar o status do primeiro pagamento e identificar o motivo de uma eventual recusa.',
            )}
          </dd>
        </div>
        <div>
          <dt>{t('Non', 'No', 'No', 'Não')}</dt>
          <dd>
            {t(
              'Identifier l’étape manquante et convenir avec le client du prochain suivi.',
              'Identify the missing step and agree on the next follow-up with the customer.',
              'Identificar el paso pendiente y acordar con el cliente cuándo volver a contactarlo.',
              'Identificar a etapa pendente e combinar com o cliente a data do próximo contato.',
            )}
          </dd>
        </div>
      </dl>
    </section>
  )
}

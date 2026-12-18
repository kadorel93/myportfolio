import { t } from './locale'
import { experience } from './data'

const lead = {
  role: experience[0].title,
  company: 'Julaya',
  year: t('Depuis nov. 2025', 'Since Nov 2025'),
}

export const featured = [
  {
    ...lead,
    image: 'refunds',
    href: '/work/remboursements',
    topic: t('Opérations de paiement', 'Payment operations'),
    title: t('Suivre les remboursements en attente', 'Tracking pending refunds'),
    teaser: t(
      'J’ai suivi les dossiers auprès des opérateurs et vérifié avec l’équipe Finance que les clients avaient bien été remboursés.',
      'I followed up with payment providers and checked with Finance that customers had received their refunds.',
    ),
    metric: t('De 3 jours à 1 jour', 'From 3 days to 1 day'),
    outcome: t(
      'Délai médian de remboursement sur un même marché, entre 2025 et les neuf premiers mois de 2026.',
      'Median refund time in one market, comparing 2025 with the first nine months of 2026.',
    ),
    problem: t(
      'Lorsqu’un remboursement tarde, comment confirmer à l’entreprise que les fonds sont bien revenus sur son compte ?',
      'When a refund takes longer than expected, how can we confirm that the money is back in the company’s account?',
    ),
    alt: t(
      'Comparaison du délai médian de remboursement sur un marché. Trois jours en 2025 et un jour de janvier à septembre 2026.',
      'Median refund time in one market. Three days in 2025 and one day from January to September 2026.',
    ),
    analysis: t(
      'Pour répondre au client, il faut rapprocher deux informations. Où en est le traitement chez l’opérateur ? Le crédit apparaît-il sur le compte de l’entreprise ?',
      'Two checks matter to the customer. Has the provider processed the refund? Has the credit appeared in the company’s account?',
    ),
    contribution: t(
      'J’ai suivi l’avancement des dossiers avec les opérateurs de paiement. Avec l’équipe Finance, j’ai ensuite vérifié que les crédits correspondaient aux remboursements attendus.',
      'I tracked refund cases with payment providers, then worked with Finance to match the credits to the expected refunds.',
    ),
    resultTitle: t('Résultat observé', 'Observed outcome'),
    deliverable: t(
      'Sur ce marché, le délai médian est passé de trois jours en 2025 à un jour de janvier à septembre 2026. Cette évolution reflète le travail de l’ensemble des équipes qui interviennent dans le remboursement.',
      'In this market, median refund time fell from three days in 2025 to one day from January to September 2026. This result reflects the work of all the teams involved in processing refunds.',
    ),
    indicators: [
      t(
        'Délai entre la confirmation de l’opérateur et le crédit effectif',
        'Time between provider confirmation and the credit reaching the account',
      ),
      t(
        'Part des remboursements qui dépassent le délai annoncé au client',
        'Share of refunds that take longer than the timeframe quoted to the customer',
      ),
    ],
  },
  {
    ...lead,
    image: 'routing',
    href: '/work/routage-mobile-money',
    topic: t('Analyse d’incident', 'Incident analysis'),
    title: t('Corriger le routage Mobile Money', 'Fixing mobile money routing'),
    teaser: t(
      'J’ai recensé 54 préfixes sur 5 réseaux. L’équipe technique a déployé les corrections sur deux marchés.',
      'I mapped 54 phone prefixes across 5 networks. Engineering rolled out the fixes in two markets.',
    ),
    metric: t('54 préfixes sur 5 réseaux', '54 prefixes across 5 networks'),
    outcome: t(
      'Corrections déployées par l’équipe technique sur deux marchés.',
      'Engineering deployed the routing updates in two markets.',
    ),
    problem: t(
      'Un paiement Mobile Money peut échouer si le numéro du destinataire est associé au mauvais réseau.',
      'A mobile money payment can fail when the recipient’s number is matched to the wrong network.',
    ),
    alt: t(
      'Illustration du contrôle du préfixe d’un numéro pour identifier le bon réseau parmi cinq opérateurs.',
      'Illustration of a phone prefix being matched to one of five mobile networks.',
    ),
    analysis: t(
      'Le préfixe du numéro permet de vérifier si le réseau retenu pour le paiement correspond à celui du destinataire. C’est un point de contrôle utile pour isoler une erreur de routage.',
      'The phone prefix helps check whether the payment was routed to the recipient’s network. A mismatch gives the team a specific routing issue to investigate.',
    ),
    contribution: t(
      'J’ai recensé les préfixes et les ai classés par réseau pour aider les développeurs à repérer les correspondances incorrectes.',
      'I collected the prefixes and grouped them by network so developers could identify incorrect matches.',
    ),
    resultTitle: t('Mise en production', 'Rollout'),
    deliverable: t(
      'Mon relevé couvrait cinq réseaux Mobile Money. L’équipe technique a déployé les mises à jour de routage sur deux marchés.',
      'My mapping covered five mobile money networks. The engineering team deployed the updated routing rules in two markets.',
    ),
    indicators: [
      t('Taux d’échec lié au routage, par réseau', 'Routing failure rate by network'),
      t(
        'Nombre de réclamations liées aux préfixes corrigés',
        'Number of complaints involving the corrected prefixes',
      ),
    ],
  },
  {
    ...lead,
    image: 'fees',
    href: '/work/simulateur-pi-spi',
    topic: t('Tests fonctionnels', 'Functional testing'),
    title: t('Tester le simulateur de frais PI-SPI', 'Testing the PI-SPI fee simulator'),
    teaser: t(
      'En testant le simulateur sur trois marchés, j’ai repéré un écart dans une projection annuelle et l’ai signalé avant la campagne.',
      'While testing the simulator across three markets, I spotted a discrepancy in one annual estimate and flagged it before the campaign.',
    ),
    metric: t('3 marchés testés', '3 markets tested'),
    outcome: t(
      'Un écart de calcul signalé avant la campagne sur l’un des scénarios de test.',
      'A calculation discrepancy flagged in one test scenario before the campaign.',
    ),
    problem: t(
      'Avant une campagne sur les paiements instantanés PI-SPI, il fallait vérifier que le simulateur présentait aux entreprises une estimation annuelle fiable.',
      'Ahead of a campaign for PI-SPI instant payments, we needed to check that the simulator gave businesses a reliable annual fee estimate.',
    ),
    alt: t(
      'Maquette du simulateur PI-SPI en mode annuel avec un écart de calcul signalé.',
      'Illustration of the PI-SPI simulator showing a discrepancy in an annual calculation.',
    ),
    analysis: t(
      'Le contrôle portait sur le coût projeté sur une année. Pour un même scénario, le montant calculé par le simulateur devait correspondre au coût attendu.',
      'I focused on the projected cost over a year. For a given scenario, the simulator’s estimate should match the expected cost.',
    ),
    contribution: t(
      'J’ai testé le simulateur de frais sur trois marchés. Dans l’un des scénarios, le résultat annuel différait du montant attendu. J’ai signalé cet écart avant le lancement de la campagne.',
      'I tested the fee simulator across three markets. One scenario produced an annual estimate that differed from the expected amount. I flagged it before the campaign launched.',
    ),
    resultTitle: t('Portée du signalement', 'Scope of the finding'),
    deliverable: t(
      'Le signalement portait sur une estimation du simulateur. Il identifiait le scénario à vérifier avant de présenter les frais aux entreprises.',
      'The finding concerned a simulated estimate. It pinpointed the scenario that needed review before businesses were shown the fees.',
    ),
    indicators: [
      t(
        'Écart entre les frais simulés et les frais attendus pour chaque scénario',
        'Difference between estimated and expected fees for each scenario',
      ),
      t(
        'Part des scénarios validés par marché avant chaque campagne',
        'Share of scenarios that pass testing in each market before a campaign',
      ),
    ],
  },
  {
    ...lead,
    image: 'receipt',
    href: '/work/validation-recus',
    year: '2026',
    topic: t('Traçabilité des paiements', 'Payment traceability'),
    title: t('Retracer les validations d’un paiement', 'Tracing payment approvals'),
    teaser: t(
      'J’ai documenté un écart de signature dans Jira. Le correctif permet de vérifier la date et l’heure de chaque validation.',
      'I documented a signature mismatch in Jira. The fix lets users verify the date and time of each approval.',
    ),
    metric: t('Date et heure', 'Date and time'),
    outcome: t(
      'Chaque validation peut désormais être vérifiée sur le reçu.',
      'Each approval can now be verified on the receipt.',
    ),
    problem: t(
      'Un écart de signature sur les reçus de paiement rendait difficile la vérification du moment où chaque validation avait eu lieu.',
      'A signature mismatch on payment receipts made it difficult to verify when each approval took place.',
    ),
    alt: t(
      'Reçu de démonstration avec un exemple fictif de date et d’heure de validation.',
      'Sample payment receipt with an illustrative approval timestamp.',
    ),
    analysis: t(
      'Pour retrouver le déroulement d’un paiement, l’entreprise doit pouvoir distinguer les validations et situer chacune dans le temps.',
      'To reconstruct a payment’s approval history, a business needs to distinguish the individual approvals and establish when each one happened.',
    ),
    contribution: t(
      'J’ai documenté l’écart de signature dans Jira pour l’équipe technique. Ce cas fait partie des 13 tickets que j’ai rédigés en 2026.',
      'I documented the signature mismatch in Jira for engineering. This was one of the 13 tickets I wrote in 2026.',
    ),
    resultTitle: t('Le correctif', 'The fix'),
    deliverable: t(
      'Le reçu permet désormais de vérifier la date et l’heure associées à chaque validation. L’entreprise peut ainsi retrouver l’ordre des validations.',
      'The receipt now shows the date and time of each approval, so the business can reconstruct the sequence of approvals.',
    ),
    indicators: [
      t(
        'Part des reçus avec un horodatage pour chaque validation',
        'Share of receipts with a timestamp for every approval',
      ),
      t(
        'Nombre de demandes de clarification sur les signatures',
        'Number of support requests about receipt signatures',
      ),
    ],
  },
]

export const otherProjects = [
  {
    image: '1',
    year: t('Depuis nov. 2025', 'Since Nov 2025'),
    company: 'Julaya',
    title: t('Guider les entreprises sur PI-SPI', 'Helping businesses use PI-SPI'),
    metric: t('2 tutoriels', '2 tutorials'),
    outcome: t('pour créer et supprimer un alias', 'on creating and deleting an alias'),
    href: '/work/alias-pi-spi',
    role: experience[0].title,
    problem: t(
      'Les entreprises qui utilisent PI-SPI doivent pouvoir créer ou supprimer un alias sans dépendre du support à chaque étape.',
      'Businesses using PI-SPI need to create or delete an alias without relying on support at every step.',
    ),
    alt: t(
      'Les deux tutoriels PI-SPI, l’un pour créer un alias, l’autre pour le supprimer.',
      'Two PI-SPI tutorials, one for creating an alias and one for deleting it.',
    ),
    analysis: t(
      'Une personne qui veut supprimer un alias doit pouvoir accéder directement à cette procédure, sans parcourir les étapes de création.',
      'Someone who wants to delete an alias should be able to find those instructions without reading through the setup steps.',
    ),
    contribution: t(
      'Julaya m’a désigné pour la représenter sur le volet technique de PI-SPI. Je traite les réclamations dans PI-RECLAM et j’accompagne les entreprises dans la gestion de leurs alias.',
      'Julaya appointed me as a technical representative for PI-SPI. I handle complaints in PI-RECLAM and help businesses manage payment aliases.',
    ),
    deliverable: t(
      'J’ai créé deux tutoriels, l’un pour ajouter un alias et l’autre pour le supprimer.',
      'I created two tutorials, one for adding an alias and one for deleting it.',
    ),
    indicators: [
      t(
        'Taux de réussite sans recours au support, par opération',
        'Completion rate without help from support for each task',
      ),
      t('Taux d’abandon à chaque étape', 'Drop-off rate at each step'),
    ],
  },
  {
    image: '2',
    year: t('Depuis nov. 2025', 'Since Nov 2025'),
    company: 'Julaya',
    title: t('Revoir les frais de virement', 'Reviewing transfer fees'),
    metric: t('2 modes de paiement', '2 payment methods'),
    outcome: t('comparés pour ajuster les tarifs', 'compared to inform pricing'),
    href: '/work/tarifs-virements',
    role: experience[0].title,
    problem: t(
      'Lors d’un changement de tarif, les frais de virement doivent correspondre au taux convenu dès la date d’effet de l’avenant.',
      'When transfer fees change, customers should be charged the agreed rate starting on the effective date of the contract amendment.',
    ),
    alt: t(
      'Comparaison des frais de virement sortant et des frais Mobile Money.',
      'Fee comparison for outgoing transfers and mobile money payments.',
    ),
    analysis: t(
      'J’ai comparé les frais des virements sortants à ceux du Mobile Money pour proposer de nouveaux taux aux entreprises.',
      'I compared outgoing transfer fees with mobile money fees to propose new rates for business customers.',
    ),
    contribution: t(
      'J’ai lancé la révision des tarifs des virements sortants et proposé de nouveaux taux par avenant.',
      'I initiated a review of outgoing transfer fees and proposed new rates in a contract amendment.',
    ),
    deliverable: t(
      'J’ai régularisé les frais de virement à compter de la date d’effet de l’avenant.',
      'I adjusted the transfer fees retroactively to the effective date of the amendment.',
    ),
    indicators: [
      t(
        'Part des virements facturés au taux convenu dès la date d’effet',
        'Share of transfers billed at the agreed rate from the effective date',
      ),
      t('Délai de correction des écarts de facturation', 'Time to correct billing discrepancies'),
    ],
  },
  {
    image: '3',
    year: '2023 – 2025',
    company: 'Julaya',
    title: t('Préparer la migration du support', 'Preparing to switch support platforms'),
    metric: 'HubSpot → Intercom',
    outcome: t('cartographie du traitement des demandes', 'support workflow mapping'),
    href: '/work/processus-support',
    role: experience[1].title,
    problem: t(
      'Avant le passage de HubSpot à Intercom, il fallait déterminer comment reprendre le suivi des demandes des clients.',
      'Before moving from HubSpot to Intercom, the team needed to decide how to keep track of customer requests.',
    ),
    alt: t(
      'Préparation du passage de HubSpot à Intercom pour le support client.',
      'Preparing to move customer support from HubSpot to Intercom.',
    ),
    analysis: t(
      'Une entreprise peut avoir ouvert son compte sans avoir effectué son premier paiement. Le suivi des demandes doit permettre de repérer ce qui bloque cette étape.',
      'A business can open an account and still struggle to make its first payment. Support requests can help pinpoint what’s getting in the way.',
    ),
    contribution: t(
      'J’ai étudié le traitement des demandes de support pour identifier les étapes à conserver ou à simplifier. J’ai aussi étendu le suivi de l’activation des comptes à un second marché.',
      'I reviewed how the team handled requests to identify steps to keep or simplify. I also expanded account activation tracking to a second market.',
    ),
    deliverable: t(
      'Une cartographie des processus de support pour préparer la migration vers Intercom.',
      'A map of support workflows to guide the planned move to Intercom.',
    ),
    indicators: [
      t(
        'Délai entre l’ouverture du compte et le premier paiement réussi',
        'Time from account opening to the first successful payment',
      ),
      t(
        'Nombre de demandes de support par étape d’activation',
        'Number of support requests at each activation step',
      ),
    ],
  },
  {
    image: '4',
    year: '2023 – 2025',
    company: 'Julaya',
    title: t('Comparer les coûts des appels du support', 'Comparing support call costs'),
    metric: t('Synthèse trimestrielle', 'Quarterly breakdown'),
    outcome: t('des coûts par marché', 'of costs by market'),
    href: '/work/couts-appels',
    role: experience[1].title,
    problem: t(
      'Comment comparer les coûts des appels du support quand plusieurs équipes recueillent les données ?',
      'How can we compare support call costs when several teams collect the data?',
    ),
    alt: t(
      'Suivi des coûts des appels du support sur les quatre trimestres.',
      'Support call costs tracked across four quarters.',
    ),
    analysis: t(
      'Une hausse des coûts peut refléter un plus grand nombre de demandes ou des appels répétés pour résoudre le même problème.',
      'Higher costs could reflect more requests or repeated calls to resolve the same issue.',
    ),
    contribution: t(
      'J’ai harmonisé la façon dont les équipes recueillent les données et présentent leurs coûts d’appels.',
      'I standardized how teams collected and reported data for the support call cost analysis.',
    ),
    deliverable: t(
      'Une synthèse trimestrielle qui permet de comparer les coûts d’appels entre marchés.',
      'A quarterly breakdown of support call costs that teams can compare across markets.',
    ),
    indicators: [
      t('Coût moyen des appels par demande résolue', 'Average call cost per resolved request'),
      t('Part des demandes nécessitant un rappel', 'Share of requests that require a callback'),
    ],
  },
]

type CaseStudy = (typeof featured)[number] | (typeof otherProjects)[number]
export const work: CaseStudy[] = [...featured, ...otherProjects]

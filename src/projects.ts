import { t } from './locale'
import { currentRole, onboardingRole, sigmaRole } from './data'

const paymentRole = {
  role: currentRole.title,
  company: 'Julaya',
  year: t('Depuis nov. 2025', 'Since Nov 2025'),
}

export const featured = [
  {
    ...paymentRole,
    image: 'routing',
    href: '/work/routage-mobile-money',
    alt: t(
      'Illustration du contrôle du préfixe d’un numéro pour identifier le bon réseau parmi cinq opérateurs.',
      'Illustration of a phone prefix being matched to one of five mobile networks.',
      'Ilustración de cómo se verifica el prefijo de un número de teléfono para identificar la red correcta entre cinco operadores.',
      'Ilustração da verificação do prefixo de um número de telefone para identificar a rede correta entre cinco operadoras.',
    ),
    title: t(
      'Pourquoi certains paiements Mobile Money échouaient',
      'Why some mobile money payments failed',
      'Por qué fallaban algunos pagos con dinero móvil',
      'Por que alguns pagamentos com dinheiro móvel falhavam',
    ),
    lead: t(
      'Certains paiements échouaient parce que la plateforme les envoyait vers le mauvais réseau. J’ai cartographié 54 préfixes sur 5 réseaux pour que l’équipe technique sache quelles règles de routage corriger.',
      'Some payments failed because the platform sent them to the wrong mobile network. I mapped 54 phone prefixes across 5 networks so engineers could see which routing rules to fix.',
    ),
    metric: t(
      'Routage corrigé au Bénin et au Togo',
      'Routing fixed in Benin and Togo',
    ),
    outcome: t(
      'L’équipe technique a corrigé les règles de routage des deux pays à partir de cette cartographie.',
      'Engineering used the map to correct the routing rules in both countries.',
    ),
    contextTitle: t(
      'Pourquoi le problème revenait',
      'Why it kept happening',
    ),
    context: t(
      'Le Bénin est passé aux numéros à 10 chiffres le 30 novembre 2024. De nouveaux préfixes apparaissaient, et la plateforme ne les reconnaissait pas toujours.',
      'Benin moved to 10-digit phone numbers on 30 November 2024. New prefixes kept appearing, and the platform did not always recognise them.',
    ),
    analysisTitle: t(
      'Associer chaque numéro à un réseau',
      'Matching each number to a network',
    ),
    analysis: t(
      'Un paiement en échec revenait sans motif. Mon tableau donnait, pour chaque préfixe, le réseau attendu. L’équipe technique le comparait au réseau choisi par la plateforme.',
      'A failed payment came back with no reason. My table gave, for each prefix, the network the payment should go to. Engineers compared it with the network the platform had picked.',
    ),
    resultTitle: t(
      'Quelles règles corriger',
      'Which rules needed a fix',
    ),
    deliverable: t(
      'Un écart désignait la règle à modifier. Si les deux réseaux concordaient, le routage était hors de cause et l’équipe cherchait ailleurs.',
      'A mismatch pointed to the rule to change. A match ruled out routing, so the team could look for another cause.',
    ),
  },
  {
    ...paymentRole,
    image: 'pricing',
    href: '/work/tarifs-virements',
    alt: t(
      'Illustration de la comparaison entre les frais de virement et les frais Mobile Money, avec la date d’effet de l’avenant.',
      'Illustration comparing bank transfer and mobile money fees alongside the effective date of the amendment.',
      'Comparación de las comisiones por transferencia bancaria y por pago con dinero móvil, junto con la fecha de entrada en vigor de la adenda.',
      'Comparação das tarifas de transferência bancária e de pagamento com dinheiro móvel, com a data de início da vigência do aditivo.',
    ),
    title: t(
      'Revoir les frais de virement des entreprises',
      'Revising bank transfer fees for businesses',
      'Revisar las comisiones por transferencias bancarias',
      'Revisão das tarifas de transferências bancárias',
    ),
    lead: t(
      'Combien coûte un même paiement à une entreprise, par virement bancaire et par Mobile Money ? J’ai comparé les deux et proposé de nouveaux taux pour les virements sortants.',
      'What does the same payment cost a business by bank transfer and by mobile money? I compared the two and proposed new rates for outgoing bank transfers.',
    ),
    metric: t(
      'De nouveaux taux à date fixe',
      'New rates from a set date',
    ),
    outcome: t(
      'J’ai inscrit le nouveau taux et sa date d’effet dans un avenant, puis régularisé chaque frais facturé après cette date.',
      'I wrote the new rate and its effective date into a contract amendment, then corrected every fee charged after that date.',
    ),
    analysisTitle: t(
      'Fixer le taux et la date',
      'Agreeing on the rate and the date',
    ),
    analysis: t(
      'L’avenant fixait le nouveau taux et le jour de son entrée en vigueur. Cette date servait de point de départ pour revoir les frais déjà payés.',
      'The amendment set the new rate and the day it took effect. That date was my starting point for reviewing fees already paid.',
    ),
    resultTitle: t(
      'Quels frais régulariser',
      'Which charges needed correcting',
    ),
    deliverable: t(
      'J’ai revu chaque virement fait à partir de cette date et corrigé tout écart avec le taux convenu. Un virement fait la veille gardait l’ancien taux.',
      'I reviewed every transfer made from that date and corrected any gap between the fee charged and the agreed rate. A transfer made the day before kept the old rate.',
    ),
  },
  {
    ...paymentRole,
    year: t('2025 à 2026', '2025 to 2026'),
    image: 'refunds',
    href: '/work/remboursements',
    alt: t(
      'Délai médian de remboursement au Bénin. Trois jours en 2025 et un jour de janvier à septembre 2026.',
      'Median refund time in Benin. Three days in 2025 and one day from January to September 2026.',
    ),
    title: t(
      'Rembourser les entreprises plus vite',
      'Getting refunds back to businesses faster',
      'Reembolsos más rápidos para las empresas',
      'Reembolsos mais rápidos para as empresas',
    ),
    lead: t(
      'Pour une entreprise, un remboursement est terminé quand l’argent est revenu sur son compte. J’ai suivi chaque dossier avec MTN, Moov et Celtiis et vérifié chaque crédit avec la Finance.',
      'A business considers a refund done when the money is back in its account. I followed each case with MTN, Moov and Celtiis and checked every credit with Finance.',
    ),
    metric: t(
      'De 3 jours à 1 jour',
      'From 3 days to 1 day',
      'De 3 días a 1 día',
      'De 3 dias para 1 dia',
    ),
    outcome: t(
      'Au Bénin, le délai médian de remboursement est passé de 3 jours en 2025 à 1 jour entre janvier et septembre 2026.',
      'The median refund time in Benin fell from 3 days in 2025 to 1 day between January and September 2026.',
    ),
    analysisTitle: t(
      'Suivre chaque remboursement en attente',
      'Tracking each pending refund',
    ),
    analysis: t(
      'J’ai demandé à chaque opérateur le statut de ses dossiers ouverts. Je séparais ainsi les remboursements en cours de ceux que l’opérateur avait clos.',
      'I asked each provider for the status of its open cases. That separated refunds still in progress from those the provider had closed.',
    ),
    resultTitle: t(
      'Vérifier que l’argent est arrivé',
      'Confirming the money arrived',
    ),
    deliverable: t(
      'Avec la Finance, je rapprochais chaque confirmation d’opérateur d’un crédit sur le compte de l’entreprise. Un crédit absent m’indiquait le dossier à relancer. Une fois le crédit visible, je prévenais l’entreprise.',
      'Finance and I matched each provider confirmation to a credit in the business account. A missing credit told me which case to chase. Once the credit showed, I told the business.',
    ),
  },
  {
    role: sigmaRole.title,
    company: sigmaRole.company,
    year: sigmaRole.dates,
    image: 'sigma',
    href: '/work/sigma',
    alt: t(
      'Maquette fictive d’un écran de suivi des microcrédits et d’un contrôle fonctionnel sur SIGMA.',
      'Illustrative mockup of a microloan tracking screen and a functional check for SIGMA.',
      'Maqueta ficticia de una pantalla de seguimiento de microcréditos y de una verificación funcional en SIGMA.',
      'Modelo ilustrativo de uma tela de acompanhamento de microcréditos e de uma verificação funcional no SIGMA.',
    ),
    title: t(
      'Faire évoluer le suivi des microcrédits dans SIGMA',
      'Improving microloan tracking in SIGMA',
      'Mejorar el seguimiento de microcréditos en SIGMA',
      'Aprimorar o acompanhamento de microcréditos no SIGMA',
    ),
    lead: t(
      'SIGMA est la plateforme du Fonds national de la microfinance du Bénin pour suivre les microcrédits accordés par les institutions de microfinance partenaires. J’ai rédigé les spécifications de ses fonctions de suivi et testé chaque évolution avec les développeurs avant sa mise en production.',
      'SIGMA is the platform Benin’s National Microfinance Fund uses to track microloans granted through partner microfinance institutions. I wrote the specifications for its loan tracking features and tested each change with the developers before release.',
    ),
    metric: t(
      'Un cas de test par évolution',
      'A test case for every change',
    ),
    outcome: t(
      'Chaque évolution avait des conditions de départ et un résultat attendu écrits, si bien que les développeurs et moi vérifiions la même chose avant la mise en ligne.',
      'Each change had written starting conditions and an expected result, so the developers and I checked the same thing before it went live.',
    ),
    analysisTitle: t(
      'Définir le résultat attendu',
      'Defining the expected result',
    ),
    analysis: t(
      'Pour chaque évolution, je décrivais les conditions de départ et le résultat que SIGMA devait produire. Les développeurs s’en servaient pour construire l’évolution et pour la tester avec moi.',
      'For each change, I described the starting conditions and the result SIGMA should produce. Developers used the same description to build the change and to test it with me.',
    ),
    resultTitle: t(
      'Un exemple de test',
      'An example of a test',
    ),
    deliverable: t(
      'Un emprunteur paie une partie d’une échéance. Le solde doit baisser et l’échéance rester ouverte. Vérifier le solde seul laisserait passer un mauvais statut.',
      'A borrower pays part of an instalment. The balance should fall, and the instalment should stay open. Checking the balance alone would miss a wrong status.',
    ),
  },
]

export const otherProjects = [
  {
    ...paymentRole,
    image: 'fees',
    href: '/work/simulateur-pi-spi',
    alt: t(
      'Maquette du simulateur PI-SPI en mode annuel avec un écart de calcul signalé.',
      'Illustration of the PI-SPI simulator showing a discrepancy in an annual calculation.',
      'Maqueta del simulador de PI-SPI en modo anual con una discrepancia de cálculo señalada.',
      'Modelo do simulador do PI-SPI no modo anual, com uma divergência de cálculo em destaque.',
    ),
    title: t(
      'Vérifier le coût annuel des paiements PI-SPI',
      'Checking annual PI-SPI payment costs',
      'Verificar el coste anual de los pagos con PI-SPI',
      'Conferir o custo anual dos pagamentos pelo PI-SPI',
    ),
    lead: t(
      'PI-SPI est le système de paiement instantané de la BCEAO. Avant la campagne PI-SPI de Julaya, j’ai testé les estimations de frais que les entreprises verraient dans le simulateur.',
      'PI-SPI is the instant payment system of the Central Bank of West African States. Before Julaya’s PI-SPI campaign, I tested the fee estimates businesses would see in its simulator.',
    ),
    metric: t(
      '1 erreur de calcul trouvée avant le lancement',
      '1 calculation error caught before launch',
    ),
    outcome: t(
      'J’ai testé des scénarios sur 3 marchés et trouvé une erreur dans l’estimation annuelle. L’équipe l’a corrigée avant que les entreprises ne la voient.',
      'I tested scenarios in 3 markets and found an error in the annual estimate. The team fixed it before businesses saw it.',
    ),
    analysisTitle: t(
      'Vérifier une année de frais',
      'Checking a full year of fees',
    ),
    analysis: t(
      'Pour chaque scénario, je comparais le coût attendu sur 12 mois avec le total affiché. L’écart apparaissait dans la projection annuelle.',
      'For each scenario, I compared the expected cost over 12 months with the total on screen. The gap appeared in the annual projection.',
    ),
    resultTitle: t(
      'Isoler l’erreur',
      'Pinpointing the error',
    ),
    deliverable: t(
      'J’ai envoyé à l’équipe le scénario et l’écart entre les deux montants, pour qu’elle sache quel calcul corriger.',
      'I sent the team the scenario and the difference between the two amounts, so they knew which calculation to fix.',
    ),
  },
  {
    ...paymentRole,
    image: 'receipt',
    href: '/work/validation-recus',
    year: '2026',
    alt: t(
      'Reçu de démonstration avec un exemple fictif de date et d’heure de validation.',
      'Sample payment receipt with an illustrative approval timestamp.',
      'Recibo de pago de ejemplo con una fecha y una hora de aprobación ficticias.',
      'Exemplo de comprovante de pagamento com data e hora de aprovação fictícias.',
    ),
    title: t(
      'Retracer les validations de paiement',
      'Tracing payment approvals',
    ),
    lead: t(
      'Quand plusieurs personnes validaient un paiement le même jour, le reçu ne montrait pas qui avait validé à quelle heure. J’ai décrit le problème à l’équipe technique.',
      'When several people approved a payment on the same day, the receipt did not show who approved it when. I wrote up the issue for engineering.',
    ),
    metric: t(
      'Une heure par validation',
      'One timestamp per approval',
    ),
    outcome: t(
      'Les entreprises voient désormais la date et l’heure de chaque validation sur le reçu.',
      'Businesses now see the date and time of each approval on the receipt.',
    ),
    analysisTitle: t(
      'Ce que le reçu devait montrer',
      'What the receipt needed to show',
    ),
    analysis: t(
      'Un jour où plusieurs personnes valident, la date seule dit peu de chose. Chaque signature a besoin de son heure.',
      'On a day with several approvals, the date alone says little. Each signature needs its own time.',
    ),
    resultTitle: t(
      'Du ticket au correctif',
      'From ticket to fix',
    ),
    deliverable: t(
      'J’ai décrit l’écart dans un ticket Jira, l’un des 13 que j’ai rédigés en 2026. Après le correctif, chaque validation affiche sa propre date et sa propre heure.',
      'I described the gap in a Jira ticket, one of 13 I wrote in 2026. After the fix, each approval showed its own date and time.',
    ),
  },
  {
    image: '1',
    href: '/work/alias-pi-spi',
    role: currentRole.title,
    company: 'Julaya',
    year: t('Depuis nov. 2025', 'Since Nov 2025'),
    alt: t(
      'Les deux tutoriels PI-SPI, l’un pour créer un alias, l’autre pour le supprimer.',
      'Two PI-SPI tutorials, one for creating an alias and one for deleting it.',
      'Dos tutoriales de PI-SPI, uno para crear un alias y otro para eliminarlo.',
      'Dois tutoriais do PI-SPI, um para criar um alias e outro para excluí-lo.',
    ),
    title: t(
      'Créer ou supprimer un alias PI-SPI',
      'Creating or deleting a PI-SPI alias',
      'Crear o eliminar un alias de PI-SPI',
      'Criar ou excluir um alias no PI-SPI',
    ),
    lead: t(
      'Sur PI-SPI, une entreprise reçoit ses paiements grâce à un alias, un identifiant court relié à son compte. J’ai rédigé deux guides pour qu’elle crée ou supprime un alias sans passer par le support.',
      'On PI-SPI, a business receives payments through an alias, a short identifier linked to its account. I wrote two guides so businesses can create or delete an alias without contacting support.',
    ),
    metric: t(
      'Un guide par tâche',
      'One guide per task',
    ),
    outcome: t(
      'Une entreprise qui supprime un alias va directement aux étapes de suppression.',
      'A business removing an alias goes straight to the deletion steps.',
    ),
    analysisTitle: t(
      'Mon rôle sur PI-SPI',
      'My role on PI-SPI',
    ),
    analysis: t(
      'Je suis le référent technique PI-SPI de Julaya. J’aide les entreprises à gérer leurs alias et à déposer leurs réclamations sur PI-RECLAM, le canal de réclamation du système.',
      'I am Julaya’s technical contact for PI-SPI. I help businesses manage their aliases and file complaints through PI-RECLAM, the system’s complaint channel.',
    ),
    resultTitle: t(
      '',
      '',
    ),
    deliverable: t(
      '',
      '',
    ),
  },
  {
    image: '3',
    href: '/work/processus-support',
    role: onboardingRole.title,
    company: 'Julaya',
    year: t('2023 à 2025', '2023 to 2025'),
    alt: t(
      'Préparation du passage de HubSpot à Intercom pour le support client.',
      'Preparing to move customer support from HubSpot to Intercom.',
      'Preparación de la migración del servicio de atención al cliente de HubSpot a Intercom.',
      'Preparação da migração do atendimento ao cliente do HubSpot para o Intercom.',
    ),
    title: t(
      'Préparer le passage de HubSpot à Intercom',
      'Preparing the move from HubSpot to Intercom',
      'Preparar el cambio de HubSpot a Intercom',
      'Preparar a migração do HubSpot para o Intercom',
    ),
    lead: t(
      'Avant que Julaya ne passe de HubSpot à Intercom, j’ai cartographié la façon dont l’équipe traitait chaque type de demande. Cette carte a servi à décider quelles étapes garder, simplifier ou supprimer.',
      'Before Julaya moved support from HubSpot to Intercom, I mapped how the team handled each type of request. We used the map to decide which steps to keep, simplify or drop.',
    ),
    metric: t(
      'Une carte commune pour la migration',
      'A shared map for the move',
    ),
    outcome: t(
      'L’équipe a revu chaque étape sur la même carte avant de la reprendre dans Intercom. J’ai aussi étendu le suivi des activations de comptes au Togo.',
      'The team reviewed each step on the same map before carrying it over. I also extended account activation tracking to Togo.',
    ),
    analysisTitle: t(
      'De l’ouverture du compte au premier paiement',
      'From account opening to the first payment',
    ),
    analysis: t(
      'Une entreprise peut ouvrir un compte et rester bloquée au premier paiement. Une activation incomplète et un paiement refusé ne se vérifient pas de la même façon.',
      'A business can open an account and still get stuck on its first payment. An incomplete activation and a declined payment need different checks.',
    ),
    resultTitle: t(
      'Une carte pour la migration',
      'A map for the migration',
    ),
    deliverable: t(
      'J’ai cartographié les étapes suivies dans HubSpot. Chacun revoyait chaque étape sur cette référence commune avant son passage dans Intercom.',
      'I mapped the steps the team followed in HubSpot. Everyone reviewed each one against the same reference before moving it to Intercom.',
    ),
  },
  {
    image: '4',
    href: '/work/couts-appels',
    role: onboardingRole.title,
    company: 'Julaya',
    year: t('2023 à 2025', '2023 to 2025'),
    alt: t(
      'Suivi des coûts des appels du support sur les quatre trimestres.',
      'Support call costs tracked across four quarters.',
      'Seguimiento de los costes de las llamadas de soporte a lo largo de cuatro trimestres.',
      'Acompanhamento dos custos das ligações de suporte ao longo de quatro trimestres.',
    ),
    title: t(
      'Comparer les coûts d’appels du support entre marchés',
      'Comparing support call costs across markets',
    ),
    lead: t(
      'Chaque équipe déclarait ses coûts d’appels dans son propre format. J’ai donné un format commun aux équipes et réuni les chiffres dans un rapport trimestriel.',
      'Each team reported its support call costs in its own format. I gave the teams one format and brought the figures into one quarterly report.',
    ),
    metric: t(
      'Un rapport trimestriel pour tous les marchés',
      'One quarterly report for all markets',
    ),
    outcome: t(
      'Les équipes pouvaient comparer leurs dépenses d’appels sur la même période et voir où elles augmentaient.',
      'Teams could compare call spending over the same period and see where it rose.',
    ),
    analysisTitle: t(
      'Un format pour toutes les équipes',
      'One format for every team',
    ),
    analysis: t(
      'Chaque équipe enregistrait ses coûts de la même façon, ce qui permettait de les additionner.',
      'Each team recorded call costs the same way, so the totals could be added up.',
    ),
    resultTitle: t(
      'Ce que montre la comparaison',
      'What the comparison shows',
    ),
    deliverable: t(
      'Une hausse sur un marché indique où regarder : plus de demandes, ou des appels répétés sur le même problème.',
      'A rise in one market tells the team where to check: more requests, or repeated calls about the same issue.',
    ),
  },
]

type CaseStudy = (typeof featured)[number] | (typeof otherProjects)[number]
export const work: CaseStudy[] = [...featured, ...otherProjects]

export const [flagship, pricingCase, refundsCase, sigmaCase] = featured
export const [simulator, receipt, aliases, migration, callCosts] = otherProjects

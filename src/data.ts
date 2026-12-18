import { t } from './locale'
import metadata from './metadata.json'

const title = t(metadata['/'].fr[0], metadata['/'].en[0])

export const profile = {
  name: 'Adonis Kpatindé',
  cvTitle: title.split(' — ')[1],
  intro: t(
    'Je transforme les incidents de paiement et les retours clients en améliorations produit. Chez Julaya, je travaille avec les équipes techniques et financières pour fiabiliser les paiements des entreprises.',
    'I turn payment incidents and customer feedback into product improvements. At Julaya, I work with engineering and finance teams to make business payments more reliable.',
  ),
  summary: t(
    'Je pilote le support B2B de Julaya sur deux marchés. J’analyse les incidents de paiement avec les développeurs, je teste les parcours clients et je vérifie les remboursements avec la Finance.',
    'I lead B2B support at Julaya across two markets. I investigate payment issues with engineers, test customer workflows and verify refunds with Finance.',
  ),
  signature: t(
    'Derrière chaque ticket de support se cache une opportunité d’améliorer le produit.',
    'Behind every support ticket is an opportunity to build a better product.',
  ),
  mobility: t('Ouvert au télétravail à l’international.', 'Open to remote roles worldwide.'),
  email: 'mrkpatinde@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adonis-kpatinde',
  photo: '/ma-photo.jpg',
  pdf: t('/cv/Adonis-Kpatinde-CV.pdf', '/en/cv/Adonis-Kpatinde-CV-EN.pdf'),
  availability: t('Ouvert aux opportunités', 'Open to opportunities'),
}

export const targetRoles = [
  'Product Operations Specialist',
  'Payment Operations Specialist',
  'Product Operations Manager',
  'Product Support Specialist',
]

export const positioning = [
  {
    title: t('Identifier les erreurs de routage', 'Identifying routing errors'),
    text: t(
      'Quand un paiement Mobile Money échoue, le réseau sélectionné est une piste à vérifier. J’ai recensé les préfixes par réseau pour aider les développeurs à corriger les correspondances.',
      'When a mobile money payment fails, one place to look is the network selected for the transfer. I mapped phone prefixes by network to help engineers correct routing rules.',
    ),
  },
  {
    title: t('Documenter les anomalies', 'Reporting product issues'),
    text: t(
      'J’ai signalé dans Jira un écart de signature sur les reçus de paiement. Après correction, les entreprises peuvent vérifier la date et l’heure de chaque validation.',
      'I reported a signature mismatch on payment receipts in Jira. After the fix, businesses could check when each approval took place.',
    ),
  },
  {
    title: t('Tester avant le lancement', 'Testing before launch'),
    text: t(
      'J’ai testé le simulateur de frais PI-SPI avant une campagne. Dans un scénario, la projection annuelle ne correspondait pas au montant attendu. J’ai signalé l’écart.',
      'I tested the PI-SPI fee simulator ahead of a campaign. One annual estimate differed from the expected amount, so I flagged it before launch.',
    ),
  },
  {
    title: t('Suivre les remboursements', 'Tracking refunds'),
    text: t(
      'Je suis les dossiers auprès des opérateurs et vérifie les crédits avec la Finance. Sur un marché, le délai médian de remboursement est passé de 3 jours en 2025 à 1 jour de janvier à septembre 2026.',
      'I follow up with providers and verify account credits with Finance. In one market, median refund time fell from 3 days in 2025 to 1 day from January to September 2026.',
    ),
  },
  {
    title: t('Faire évoluer les tarifs', 'Revising transfer fees'),
    text: t(
      'Après avoir comparé les frais de virement aux frais Mobile Money, j’ai proposé de nouveaux taux par avenant. J’ai ensuite régularisé les frais à sa date d’effet.',
      'I compared bank transfer and mobile money fees, proposed new rates in a contract amendment and adjusted the charges from its effective date.',
    ),
  },
  {
    title: t('Cartographier les parcours', 'Mapping customer workflows'),
    text: t(
      'J’ai étendu le suivi des activations à un deuxième marché et cartographié le traitement des demandes pour préparer la migration de HubSpot vers Intercom.',
      'I expanded account activation tracking to a second market and mapped support workflows to prepare for the move from HubSpot to Intercom.',
    ),
  },
]

export const supportPeriod = t(
  'Mes résultats sur Intercom · Du 1er janvier au 7 décembre 2026',
  'My results on Intercom · January 1 to December 7, 2026',
)
export const metrics = [
  { value: '400', label: t('Conversations clôturées', 'Conversations closed') },
  { value: t('1 h 25', '1h 25m'), label: t('Délai moyen de clôture', 'Average time to close') },
  {
    value: t('100 %', '100%'),
    label: t('CSAT (40 avis positifs sur 40)', 'CSAT (40 of 40 positive ratings)'),
  },
]

export const experience = [
  {
    title: t('Responsable Pays Support', 'Country Support Lead'),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t('Depuis le 1er nov. 2025', 'Nov 1, 2025 – Present'),
    impact: t('Paiements B2B · 2 marchés', 'B2B payments · 2 markets'),
    bullets: [
      t(
        'J’ai recensé 54 préfixes sur 5 réseaux Mobile Money. Les développeurs ont corrigé le routage sur 2 marchés.',
        'I mapped 54 prefixes across 5 mobile money networks. Engineering rolled out routing fixes in two markets.',
      ),
      t(
        'J’ai documenté 13 tickets Jira en 2026, dont un écart de signature sur les reçus. Le correctif permet de vérifier la date et l’heure de chaque validation.',
        'I documented 13 Jira tickets in 2026, including a signature mismatch on receipts. The fix lets users verify the date and time of each approval.',
      ),
      t(
        'J’ai testé le simulateur de frais PI-SPI sur 3 marchés et signalé un écart de calcul annuel avant la campagne.',
        'I tested PI-SPI fees in 3 markets and flagged a discrepancy in the annual estimate before the campaign.',
      ),
      t(
        'J’ai suivi les remboursements avec les opérateurs et la Finance. Sur un marché, le délai médian est passé de 3 jours en 2025 à 1 jour de janvier à septembre 2026.',
        'I tracked refunds with providers and Finance. In one market, median refund time fell from 3 days in 2025 to 1 day from January to September 2026.',
      ),
      t(
        'J’ai comparé les frais de virement et de Mobile Money, puis proposé de nouveaux taux par avenant.',
        'I compared bank transfer and mobile money fees, then proposed new rates in a contract amendment.',
      ),
      t(
        'Je représente Julaya sur le volet technique de PI-SPI. Je gère les réclamations dans PI-RECLAM et j’ai créé deux tutoriels sur les alias de paiement.',
        'I represent Julaya on technical matters for PI-SPI. I handle complaints in PI-RECLAM and created two guides to payment aliases.',
      ),
      t(
        'En 2026, j’ai aidé les équipes commerciales et opérationnelles à activer 11 comptes d’entreprise.',
        'In 2026, I helped sales and operations teams activate 11 business accounts.',
      ),
    ],
  },
  {
    title: t(
      'Sales Development Representative, Customer Support et Onboarder',
      'Sales Development Representative, Support & Onboarding',
    ),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t('9 févr. 2023 – 31 oct. 2025', 'Feb 9, 2023 – Oct 31, 2025'),
    impact: t('Activation des comptes', 'Account activation'),
    bullets: [
      t(
        'J’ai formé les équipes clientes et étendu le suivi des activations à un second marché.',
        'Trained client teams and expanded account activation tracking to a second market.',
      ),
      t(
        'J’ai cartographié les processus de support pour préparer la migration de HubSpot vers Intercom.',
        'Mapped support workflows to prepare for the move from HubSpot to Intercom.',
      ),
      t(
        'J’ai formé l’équipe à la relation client et documenté la mesure de l’effort client (CES).',
        'Trained the team in customer service and documented how to measure Customer Effort Score.',
      ),
      t(
        'J’ai harmonisé le suivi trimestriel des coûts d’appels du support sur plusieurs marchés.',
        'Standardized how support teams collected and reported quarterly call costs across markets.',
      ),
    ],
  },
  {
    title: t('Analyste fonctionnel', 'Functional Analyst'),
    company: 'Advanced Digital Services (ex-ASMA)',
    logo: null,
    dates: '',
    impact: '',
    bullets: [
      t(
        'J’ai rédigé les spécifications de SIGMA, outil de suivi des microcrédits, et testé les évolutions.',
        'Wrote specifications for SIGMA, a microloan tracking platform, and tested updates with developers.',
      ),
    ],
  },
  {
    title: t('Représentant commercial', 'Sales Representative'),
    company: 'Afrointelligence',
    logo: 'afrointelligence.png',
    dates: '',
    impact: '',
    bullets: [],
  },
  {
    title: t('Agent de centre d’appels', 'Call Centre Agent'),
    company: 'VIPP Interstis',
    logo: 'vipp.webp',
    dates: '',
    impact: '',
    bullets: [],
  },
  {
    title: t('Commercial', 'Wholesale Sales Representative'),
    company: 'Ets Hanniel',
    logo: 'hanniel.jpg',
    dates: '2017 – 2020',
    impact: '',
    bullets: [t('Vente en gros de sacs de riz.', 'Sold bagged rice in bulk.')],
  },
  {
    title: t('Conseiller technico-commercial', 'Technical Sales Advisor'),
    company: 'Moov Africa',
    logo: 'moov.png',
    dates: t('Juil. 2014 – sept. 2017', 'Jul 2014 – Sep 2017'),
    impact: '',
    bullets: [],
  },
]
export const education = [
  {
    title: t(
      'Introduction à la cartographie des processus métiers avec BPMN',
      'Introduction to Business Process Mapping with BPMN',
    ),
    company: 'Université Jean Moulin Lyon 3 / FUN MOOC',
    logo: 'lyon3.png',
    partnerLogo: 'fun.png',
    dates: '2026',
    description: t('Badge de formation', 'Course badge'),
  },
  {
    title: t(
      'Informatique, systèmes, réseaux et sécurité',
      'Computer Science, Systems, Networks and Security',
    ),
    company: 'ESGIS',
    logo: 'esgis.png',
    dates: '2015 – 2016',
    description: t('Études en troisième année', 'Third-year studies'),
  },
  {
    title: t('DTS en téléinformatique', 'DTS in Data Communications'),
    company: 'École supérieure multinationale des télécommunications (ESMT)',
    logo: 'esmt.webp',
    dates: '2014',
    description: '',
  },
]
export const tools = [
  ['notion', 'Notion'],
  ['slack', 'Slack'],
  ['hubspot', 'HubSpot'],
  ['odoo', 'Odoo'],
  ['intercom', 'Intercom'],
  ['google-sheets', 'Google Sheets'],
  ['excel', 'Microsoft Excel'],
  ['google-workspace', 'Google Workspace'],
  ['forest-admin', 'Forest Admin'],
  ['jira', 'Jira'],
] as const

export const skills = [
  {
    title: t('Compétences', 'Skills'),
    text: t(
      'Analyse d’incidents · Tests fonctionnels · Cartographie BPMN · Paiements B2B · Onboarding',
      'Incident analysis · Functional testing · BPMN process mapping · B2B payments · Onboarding',
    ),
  },
  { title: t('Outils', 'Tools') },
  {
    title: t('Langues', 'Languages'),
    text: t(
      'Français courant · Anglais intermédiaire · Fon, goun et mina courants à l’oral',
      'Fluent French · Intermediate English · Fluent in spoken Fon, Goun and Mina',
    ),
  },
]
export const interest = t(
  'J’élève et je vends des lapins depuis plus de deux ans. J’ai appris en autodidacte.',
  'I taught myself to raise rabbits. I’ve raised and sold them for over two years.',
)

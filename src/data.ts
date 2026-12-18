import { t } from './locale'
import metadata from './metadata.json'

const title = t(metadata['/'].fr[0], metadata['/'].en[0])

export const profile = {
  name: 'Adonis Kpatindé',
  cvTitle: title.split(' — ')[1],
  intro: t(
    'Je pilote le support B2B de Julaya sur deux marchés. Pour comprendre pourquoi certains paiements Mobile Money échouaient, j’ai recensé 54 préfixes sur 5 réseaux. L’équipe technique a ensuite corrigé le routage.',
    'I lead B2B support at Julaya across two markets. To find out why some mobile money payments failed, I mapped 54 phone prefixes across 5 networks. Our engineering team then updated the routing rules.',
  ),
  summary: t(
    'Je pilote le support B2B de Julaya sur deux marchés. Je vise un poste en Product Operations pour aider les équipes produit à résoudre les incidents de paiement récurrents et à simplifier les parcours clients.',
    'I lead B2B support at Julaya across two markets. I’m looking for a Product Operations role where I can help teams resolve recurring payment issues and simplify the customer experience.',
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
  'Associate Product Manager',
  'Product Analyst',
  'Payment Operations Specialist',
  'Product Support Engineer',
  'Business Analyst – Fintech',
]

export const positioning = [
  {
    title: t('Support et expérience client', 'Customer support and experience'),
    text: t(
      'Je gère les réclamations et je forme mes collègues à la relation client. J’ai aussi documenté une méthode pour mesurer l’effort que les clients doivent fournir pour obtenir de l’aide.',
      'I handle complaints and train colleagues in customer service. I also documented how to measure the effort customers put into getting help.',
    ),
  },
  {
    title: t('Opérations de paiement', 'Payment operations'),
    text: t(
      'Quand une entreprise attend un remboursement, je suis le dossier avec l’opérateur et je vérifie avec l’équipe Finance que le compte a bien été crédité.',
      'When a business is waiting for a refund, I follow up with the payment provider and check with Finance that the account has been credited.',
    ),
  },
  {
    title: t('Tests fonctionnels', 'Functional testing'),
    text: t(
      'J’ai testé le simulateur de frais PI-SPI sur trois marchés. J’ai repéré un écart dans le calcul annuel d’un scénario et l’ai signalé avant le lancement de la campagne.',
      'I tested the PI-SPI fee simulator across three markets. I flagged a discrepancy in the annual calculation for one scenario before the campaign launched.',
    ),
  },
  {
    title: t('Accompagnement des entreprises', 'Business onboarding'),
    text: t(
      'J’accompagne les entreprises de l’ouverture du compte au premier paiement. Pour les paiements instantanés, j’ai créé deux tutoriels qui expliquent comment gérer un alias PI-SPI.',
      'I guide businesses from account setup to their first payment. For instant payments, I created two tutorials on managing PI-SPI payment aliases.',
    ),
  },
  {
    title: t('Cartographie des processus', 'Process mapping'),
    text: t(
      'Avant la migration de HubSpot vers Intercom, j’ai cartographié le traitement des demandes pour montrer comment les équipes suivent chaque client.',
      'Ahead of the move from HubSpot to Intercom, I mapped how support teams handle requests and follow up with each customer.',
    ),
  },
  {
    title: t('Analyse fonctionnelle', 'Functional analysis'),
    text: t(
      'Pour SIGMA, une plateforme de suivi des microcrédits, j’ai rédigé les spécifications et testé les évolutions avec les développeurs avant leur mise en production.',
      'I wrote specifications for SIGMA, a microloan tracking platform, and tested changes with developers before release.',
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
  { value: t('100 %', '100%'), label: t('CSAT (40 avis positifs sur 40)', 'CSAT (40 of 40 positive ratings)') },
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
        'En 2026, j’ai aidé les équipes commerciales et opérationnelles à activer 11 comptes d’entreprise.',
        'In 2026, I helped sales and operations teams activate 11 business accounts.',
      ),
      t(
        'J’ai suivi les remboursements avec les opérateurs et la Finance. Sur un marché, le délai médian est passé de 3 jours en 2025 à 1 jour de janvier à septembre 2026.',
        'I tracked refunds with payment providers and Finance. In one market, median refund time fell from 3 days in 2025 to 1 day from January to September 2026.',
      ),
      t(
        'J’ai recensé 54 préfixes sur 5 réseaux Mobile Money pour aider les développeurs à corriger le routage.',
        'I mapped 54 prefixes across 5 mobile money networks to help engineers fix routing errors.',
      ),
      t(
        'Julaya m’a désigné comme représentant technique pour PI-SPI. Je gère les réclamations dans PI-RECLAM et j’ai créé deux tutoriels sur les alias de paiement.',
        'I represent Julaya on technical matters for PI-SPI and handle complaints in PI-RECLAM. I created two tutorials on payment aliases.',
      ),
      t(
        'J’ai testé le simulateur de frais PI-SPI sur trois marchés et signalé un écart de calcul avant la campagne.',
        'I tested the PI-SPI fee simulator in three markets and flagged a discrepancy before the campaign.',
      ),
      t(
        'J’ai lancé la révision des tarifs des virements sortants et régularisé les frais à la date d’effet de l’avenant.',
        'I initiated a review of outgoing transfer fees and adjusted charges from the agreed effective date.',
      ),
      t(
        'En 2026, j’ai documenté 13 tickets dans Jira, dont un écart de signature sur les reçus. Le correctif permet de vérifier la date et l’heure de chaque validation.',
        'I logged 13 Jira tickets in 2026. One fix lets users verify approval dates and times on receipts.',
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
        'J’ai qualifié les besoins des entreprises, formé leurs équipes et suivi leurs premières opérations.',
        'Assessed business needs, trained client teams and followed up on their first transactions.',
      ),
      t(
        'J’ai étendu le suivi des activations à un second marché et préparé la migration de HubSpot vers Intercom.',
        'Expanded activation tracking to a second market and mapped support workflows for the move to Intercom.',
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
      'Onboarding B2B · Gestion des incidents et réclamations · Analyse fonctionnelle · Tests · Cartographie BPMN',
      'B2B onboarding · Incident and complaint management · Functional analysis · Testing · BPMN process mapping',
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
export const work = [
  {
    year: t('Depuis nov. 2025', 'Since Nov 2025'),
    company: 'Julaya',
    title: t('Fiabiliser le routage Mobile Money', 'Improving mobile money routing'),
    metric: t('54 préfixes', '54 prefixes'),
    outcome: t('recensés sur cinq réseaux', 'mapped across five networks'),
    href: '/work/routage-mobile-money',
  },
  {
    year: t('Depuis nov. 2025', 'Since Nov 2025'),
    company: 'Julaya',
    title: t('Guider les entreprises sur PI-SPI', 'Helping businesses use PI-SPI'),
    metric: t('2 tutoriels', '2 tutorials'),
    outcome: t('pour créer et supprimer un alias', 'on creating and deleting an alias'),
    href: '/work/alias-pi-spi',
  },
  {
    year: t('Depuis nov. 2025', 'Since Nov 2025'),
    company: 'Julaya',
    title: t('Revoir les frais de virement', 'Reviewing transfer fees'),
    metric: t('2 modes de paiement', '2 payment methods'),
    outcome: t('comparés pour ajuster les tarifs', 'compared to inform pricing'),
    href: '/work/tarifs-virements',
  },
  {
    year: '2023 – 2025',
    company: 'Julaya',
    title: t('Préparer la migration du support', 'Preparing to switch support platforms'),
    metric: 'HubSpot → Intercom',
    outcome: t('cartographie du traitement des demandes', 'support workflow mapping'),
    href: '/work/processus-support',
  },
  {
    year: '2023 – 2025',
    company: 'Julaya',
    title: t('Comparer les coûts des appels du support', 'Comparing support call costs'),
    metric: t('Synthèse trimestrielle', 'Quarterly breakdown'),
    outcome: t('des coûts par marché', 'of costs by market'),
    href: '/work/couts-appels',
  },
]

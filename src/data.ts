import { t } from './locale'

const specialties = t('Paiements · Expérience client', 'Payments · Customer Experience')

export const profile = {
  name: 'Adonis Kpatindé',
  specialties,
  cvTitle: 'Product Operations · ' + specialties,
  intro: t(
    'J’aide les fintechs à repérer ce qui bloque un paiement et à simplifier le parcours client. Chez Julaya, j’analyse les incidents signalés par les entreprises et je coordonne leur suivi avec les équipes produit, technique et opérations.',
    'I help fintechs identify where customers get stuck and improve the payment experience. At Julaya, I work with product, engineering and operations teams to investigate payment issues and follow up on fixes.',
  ),
  summary: t(
    'Chez Julaya, j’accompagne les entreprises sur deux marchés. J’analyse les incidents de paiement et je traduis les retours clients en pistes d’amélioration pour les équipes produit et technique.',
    'At Julaya, I support businesses across two markets. I investigate payment issues and turn customer feedback into recommendations for product and engineering teams.',
  ),
  signature: t(
    'Derrière chaque ticket de support se cache une opportunité d’améliorer le produit.',
    'Behind every support ticket is an opportunity to build a better product.',
  ),
  mobility: t(
    'Ouvert au télétravail et à la mobilité internationale.',
    'Open to remote work and international relocation.',
  ),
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
    title: 'Product Operations',
    text: t(
      'Je documente les anomalies dans Jira pour que le support, le produit et les développeurs puissent suivre le même incident.',
      'I document issues in Jira so support, product and engineering can follow the same incident from report to resolution.',
    ),
  },
  {
    title: t('Opérations de paiement', 'Payment operations'),
    text: t(
      'Quand un paiement échoue, je vérifie le réseau de destination et je coordonne le suivi avec les partenaires concernés.',
      'When a payment fails, I check the destination network and coordinate follow-up with the payment partners involved.',
    ),
  },
  {
    title: t('Analyse des retours clients', 'Customer insights'),
    text: t(
      'J’analyse les réclamations qui reviennent le plus souvent pour repérer les étapes du parcours à simplifier.',
      'I look for patterns in recurring complaints to identify steps that take too much effort for customers.',
    ),
  },
  {
    title: t('Adoption du produit', 'Product adoption'),
    text: t(
      'J’accompagne les entreprises jusqu’au premier paiement et je crée des tutoriels pour les aider à utiliser les nouvelles fonctionnalités.',
      'I guide businesses through their first payment and create tutorials they can use to learn new features on their own.',
    ),
  },
  {
    title: t('Amélioration des processus', 'Process improvement'),
    text: t(
      'Je cartographie le traitement des demandes pour identifier les étapes à conserver ou à simplifier lors d’un changement d’outil.',
      'I map how teams handle requests to see which steps to keep or simplify when switching support platforms.',
    ),
  },
  {
    title: t('Analyse fonctionnelle', 'Functional analysis'),
    text: t(
      'Je précise ce que le logiciel doit permettre de faire à chaque étape, comme pour le suivi des microcrédits sur SIGMA.',
      'I translate business needs into requirements for how software should work, as I did for microloan tracking in SIGMA.',
    ),
  },
]

export const metrics = [
  { value: '54', label: t('Préfixes téléphoniques recensés', 'Phone prefixes mapped') },
  { value: '5', label: t('Réseaux Mobile Money analysés', 'Mobile money networks analyzed') },
  { value: '2', label: t('Marchés accompagnés chez Julaya', 'Markets supported at Julaya') },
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
        'J’analyse les incidents de paiement, documente les anomalies dans Jira et coordonne le suivi avec les partenaires.',
        'Investigate payment incidents, document issues in Jira and coordinate follow-up with payment partners.',
      ),
      t(
        'J’ai associé chaque préfixe téléphonique à son réseau pour fiabiliser le routage des paiements Mobile Money.',
        'Mapped each phone prefix to its network to help route mobile money payments correctly.',
      ),
      t(
        'Je traite les réclamations dans PI-RECLAM et j’ai créé deux tutoriels sur la création et la suppression d’alias PI-SPI.',
        'Manage complaints in PI-RECLAM and guide customers with two tutorials I created on PI-SPI aliases.',
      ),
      t(
        'J’ai comparé les frais de virement à ceux du Mobile Money et proposé de nouveaux tarifs.',
        'Compared bank transfer and mobile money fees to propose new rates and adjust billing.',
      ),
    ],
  },
  {
    title: t(
      'Sales Development Representative, Customer Support et Onboarder',
      'Sales Development Representative, Customer Support and Onboarding',
    ),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t('9 févr. 2023 – 31 oct. 2025', 'Feb 9, 2023 – Oct 31, 2025'),
    impact: t('Activation des comptes', 'Account activation'),
    bullets: [
      t(
        'J’ai qualifié les prospects, formé les entreprises à la plateforme et adapté le suivi de l’activation des comptes.',
        'Qualified leads, trained businesses on the platform and adapted how the team tracked account activation.',
      ),
      t(
        'J’ai cartographié les processus du support pour préparer la migration de HubSpot vers Intercom.',
        'Mapped support workflows to prepare for the move from HubSpot to Intercom.',
      ),
      t(
        'J’ai formé l’équipe à la relation client et documenté la mesure de l’effort client (Customer Effort Score).',
        'Trained the team in customer service and documented how to measure Customer Effort Score.',
      ),
      t(
        'J’ai harmonisé la collecte et la synthèse trimestrielle des coûts d’appels du support sur plusieurs marchés.',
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
        'Analyse fonctionnelle de SIGMA, plateforme de suivi des microcrédits.',
        'Analyzed the functionality of SIGMA, a platform for tracking microloans.',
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
      'Analyse d’incidents · Activation des comptes B2B · Cartographie BPMN · Mesure de l’effort client (CES)',
      'Incident analysis · B2B account activation · BPMN process mapping · Customer Effort Score (CES)',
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

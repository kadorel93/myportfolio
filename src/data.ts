import { t } from './locale'
import metadata from './metadata.json'

const title = t(metadata['/'].fr[0], metadata['/'].en[0])

export const profile = {
  name: 'Adonis Kpatindé',
  cvTitle: title.split(' — ')[1],
  intro: t(
    'Chez Julaya, j’ai aidé à corriger le routage Mobile Money sur deux marchés et lancé la révision des tarifs de virement. Sur SIGMA, j’ai rédigé les spécifications et testé les évolutions avec les développeurs.',
    'At Julaya, I helped fix mobile money routing in two markets and initiated a review of bank transfer fees. For SIGMA, I wrote functional specifications and tested changes with engineers.',
  ),
  summary: t(
    'Chez Julaya, je pilote le support B2B sur deux marchés. J’analyse les échecs de paiement avec les développeurs et j’ai lancé la révision des tarifs de virement. Mon expérience sur SIGMA couvre les spécifications et les tests fonctionnels.',
    'I lead B2B support across two markets at Julaya. I investigate failed payments with engineers and initiated a review of transfer fees. My work on SIGMA included writing specifications and testing changes before release.',
  ),
  signature: t(
    'Je transforme les problèmes rencontrés sur le terrain en améliorations concrètes pour les produits financiers.',
    'I turn the problems customers encounter into practical improvements to financial products.',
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
    title: t('Revoir les tarifs de virement', 'Revising transfer fees'),
    text: t(
      'Chez Julaya, j’ai pris l’initiative de revoir les tarifs des virements sortants après avoir comparé leurs frais à ceux du Mobile Money. J’ai proposé de nouveaux taux et régularisé les frais à la date d’effet de l’avenant.',
      'At Julaya, I initiated a review of outgoing transfer fees after comparing them with mobile money fees. I proposed new rates and adjusted charges from the effective date of the amendment.',
    ),
  },
  {
    title: t('Spécifier et tester les évolutions', 'Writing and testing requirements'),
    text: t(
      'Chez Advanced Digital Services, j’ai rédigé les spécifications fonctionnelles de SIGMA pour le suivi des microcrédits. J’ai ensuite testé les évolutions avec les développeurs avant leur mise en production.',
      'At Advanced Digital Services, I wrote functional specifications for SIGMA, a microloan tracking platform. I then tested changes with developers before release.',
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
    title: t('Cartographier les parcours', 'Mapping customer workflows'),
    text: t(
      'J’ai étendu le suivi des activations à un deuxième marché et cartographié le traitement des demandes pour préparer la migration de HubSpot vers Intercom.',
      'I expanded account activation tracking to a second market and mapped support workflows to prepare for the move from HubSpot to Intercom.',
    ),
  },
]

export const supportSummary = t(
  'Intercom · Du 1er janvier au 7 décembre 2026, j’ai clôturé 400 conversations en 1 h 25 en moyenne et reçu 40 avis positifs sur 40.',
  'Intercom · From January 1 to December 7, 2026, I closed 400 conversations in an average of 1 h 25 min and received 40 positive ratings out of 40.',
)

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
        'I mapped 54 prefixes across 5 mobile money networks. Engineering deployed routing fixes in two markets.',
      ),
      t(
        'J’ai lancé la révision des tarifs de virement après comparaison avec le Mobile Money, proposé de nouveaux taux par avenant et régularisé les frais à sa date d’effet.',
        'I compared bank transfer and mobile money fees, initiated a pricing review, proposed new rates in a contract amendment and adjusted fees from its effective date.',
      ),
      t(
        'J’ai suivi les remboursements avec les opérateurs et vérifié les crédits avec la Finance. Sur un marché, le délai médian est passé de 3 jours en 2025 à 1 jour de janvier à septembre 2026.',
        'I tracked refunds with payment providers and verified credits with Finance. In one market, median refund time fell from 3 days in 2025 to 1 day in January–September 2026.',
      ),
      t(
        'J’ai documenté 13 tickets Jira en 2026, dont une anomalie de signature sur les reçus. Le correctif permet de vérifier la date et l’heure de chaque validation.',
        'I documented 13 Jira issues in 2026, including a signature mismatch on receipts. The fix lets customers verify the date and time of each approval.',
      ),
      t(
        'J’ai testé le simulateur PI-SPI sur 3 marchés et signalé un écart de calcul annuel avant la campagne.',
        'I tested the PI-SPI simulator in 3 markets and flagged an error in the annual estimate before launch.',
      ),
    ],
    additional: [
      t(
        'Je représente Julaya sur le volet technique de PI-SPI. Je gère PI-RECLAM et j’ai créé deux tutoriels sur les alias de paiement.',
        'I represent Julaya on PI-SPI technical matters, handle complaints in PI-RECLAM and wrote two guides on payment aliases.',
      ),
      t(
        'Avec les équipes commerciales et opérationnelles, j’ai accompagné l’activation de 11 comptes d’entreprise en 2026.',
        'I worked with Sales and Operations to help 11 businesses activate their accounts in 2026.',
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
    ],
    additional: [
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
    title: t('Représentant commercial', 'Sales Representative'),
    company: 'Afro Intelligence',
    logo: 'afrointelligence.png',
    dates: t('Juil. – déc. 2022', 'Jul – Dec 2022'),
    impact: '',
    bullets: [],
  },
  {
    title: t('Analyste fonctionnel', 'Functional Analyst'),
    company: 'Advanced Digital Services (ex-ASMA)',
    logo: null,
    dates: '2019 – 2021',
    impact: t('SIGMA · Microcrédit', 'SIGMA · Microloans'),
    bullets: [
      t(
        'J’ai rédigé les spécifications fonctionnelles de SIGMA, plateforme de suivi des microcrédits.',
        'Wrote functional specifications for SIGMA, a microloan tracking platform.',
      ),
      t(
        'J’ai testé les évolutions avec les développeurs avant leur mise en production.',
        'Tested changes with developers before release.',
      ),
    ],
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
export const [currentRole, onboardingRole, afroRole, sigmaRole, moovRole] = experience
export const selectedExperience = [currentRole, onboardingRole, sigmaRole]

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
      'Analyse des échecs de paiement · Suivi des indicateurs · Tarification · Spécifications fonctionnelles · Tests · Gestion des incidents · Cartographie BPMN',
      'Payment failure analysis · Performance metrics · Pricing · Functional specifications · Testing · Incident management · BPMN process mapping',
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

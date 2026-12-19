import { t } from './locale'
import metadata from './metadata.json'

const title = t(metadata['/'].fr[0], metadata['/'].en[0])

export const profile = {
  name: 'Adonis Kpatindé',
  cvTitle: title.split(' — ')[1],
  intro: t(
    "Je transforme les échecs de paiement en améliorations produit sur les marchés Mobile Money en Afrique de l'Ouest.",
    'I turn failed payments into product improvements across West African mobile money markets.',
  ),
  subtitle: t(
    "Responsable Support & Product Ops B2B chez Julaya (Bénin & Togo) — ouvert au télétravail à l'international.",
    'B2B Support & Product Ops Lead at Julaya (Benin & Togo) — open to remote roles worldwide.',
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
  availability: t(
    'Ouvert aux opportunités · Product & Payment Ops',
    'Open to opportunities · Product & Payment Ops',
  ),
}

export const targetRoles = [
  'Product Operations Specialist',
  'Payment Operations Specialist',
  'Product Operations Manager',
  'Product Support Specialist',
]

export const experience = [
  {
    title: t('Responsable Pays Support', 'Country Support Lead'),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t('Depuis le 1er nov. 2025', 'Nov 1, 2025 – Present'),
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
  },
  {
    title: t(
      'Sales Development Representative, Customer Support et Onboarder',
      'Sales Development Representative, Support & Onboarding',
    ),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t('9 févr. 2023 – 31 oct. 2025', 'Feb 9, 2023 – Oct 31, 2025'),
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
  },
  {
    title: t('Représentant commercial', 'Sales Representative'),
    company: 'Afro Intelligence',
    logo: 'afrointelligence.png',
    dates: t('Juil. – déc. 2022', 'Jul – Dec 2022'),
    bullets: [],
  },
  {
    title: t('Analyste fonctionnel', 'Functional Analyst'),
    company: 'Advanced Digital Services (ex-ASMA)',
    logo: null,
    dates: '2019 – 2021',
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
    shortTitle: t('Cartographie des processus avec BPMN', 'Process mapping with BPMN'),
    shortCompany: 'Lyon 3 / FUN MOOC',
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
    shortCompany: 'ESMT',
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
  'Basé à Cotonou, Bénin · Intérêt personnel : élevage cunicole (projet agro-écologique en autonomie).',
  'Based in Cotonou, Benin · Personal interest: raising rabbits as an independent agroecology project.',
)

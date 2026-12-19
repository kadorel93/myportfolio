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
    'Je pilote le support B2B de Julaya sur deux marchés. J’analyse les échecs de paiement et coordonne les correctifs avec les développeurs.',
    'Lead B2B support across two markets at Julaya. Investigate failed payments and coordinate fixes with engineers and payment providers.',
  ),
  signature: t(
    'Je transforme les problèmes rencontrés sur le terrain en améliorations concrètes pour les produits financiers.',
    'I turn the problems customers encounter into practical improvements to financial products.',
  ),
  mobility: t("Ouvert au télétravail à l'international", 'Open to remote roles worldwide'),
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
        'Cartographié 54 préfixes sur 5 réseaux Mobile Money pour isoler la cause racine des échecs et déclencher le correctif de routage sur 2 marchés.',
        'Mapped 54 phone prefixes across 5 mobile money networks, pinpointing the root cause of payment failures and triggering a routing fix in 2 markets.',
      ),
      t(
        "Piloté la révision des tarifs de virement (benchmark Mobile Money, proposition d'avenant, régularisation des frais à la date d'effet).",
        'Led a review of bank transfer fees, benchmarked mobile money rates, proposed a contract amendment and adjusted fees from its effective date.',
      ),
      t(
        'Structuré le suivi inter-opérateurs (MTN, Moov, Celtiis) et le rapprochement Finance, réduisant le délai médian de remboursement de 3 j à 1 j (janv.–sept. 2026).',
        'Streamlined refund tracking with MTN, Moov and Celtiis and reconciled credits with Finance, cutting median refund time from 3 days to 1 day (Jan–Sep 2026).',
      ),
      t(
        'Documenté 13 tickets Jira en 2026, dont une anomalie de signature sur les reçus, permettant la vérification horodatée de chaque validation.',
        'Documented 13 Jira tickets in 2026, including a receipt signature issue. The fix lets users verify the timestamp of each approval.',
      ),
      t(
        'Validé le simulateur PI-SPI sur 3 marchés et corrigé un écart de calcul annuel avant le lancement de la campagne.',
        'Validated the PI-SPI fee simulator in 3 markets and corrected an annual calculation error before the campaign launched.',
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
        'Formé les équipes clientes et étendu le suivi des activations de comptes à un second marché.',
        'Trained client teams and expanded account activation tracking to a second market.',
      ),
      t(
        'Cartographié les processus de support pour préparer la migration de HubSpot vers Intercom.',
        'Mapped support workflows for the migration from HubSpot to Intercom.',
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
        'Rédigé les spécifications fonctionnelles de SIGMA, plateforme de suivi des microcrédits.',
        'Wrote functional specifications for SIGMA, a microloan tracking platform.',
      ),
      t(
        'Mené les tests fonctionnels avec les développeurs avant la mise en production.',
        'Conducted functional tests with developers before release.',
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

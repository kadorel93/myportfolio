import { t } from './locale'

export const profile = {
  name: 'Adonis Kpatindé',
  cvTitle: t(
    'Customer Success et opérations de paiement · Responsable Pays Support, Julaya',
    'Customer Success and payment operations · Country Support Lead, Julaya',
  ),
  intro: t(
    'Je suis Responsable Pays Support chez Julaya, société de paiements B2B au Bénin et au Togo. Je gère seul le support des deux marchés. Je m’appuie sur les cas clients et les données de paiement pour montrer aux équipes produit et opérations ce qu’il faut corriger, puis je mesure le résultat.',
    'I am Country Support Lead at Julaya, a B2B payments company in Benin and Togo. I run support for both markets on my own. I use customer cases and payment data to show product and operations teams what to fix, then I measure the result.',
  ),
  summary: t(
    'Depuis 2023, je suis les entreprises clientes de Julaya au Bénin et au Togo, de l’onboarding aux incidents de paiement du quotidien. Je suis l’usage et la satisfaction de chaque compte pour repérer les clients à risque, et je fais corriger leurs problèmes avec les équipes produit et technique. Ma cartographie de 54 préfixes sur 5 réseaux a permis à l’équipe technique de corriger le routage Mobile Money dans les deux pays.',
    'Since 2023, I have looked after Julaya’s business clients in Benin and Togo, from onboarding to daily payment issues. I track each account’s usage and satisfaction to spot clients at risk, and I get their problems fixed with product and engineering. My map of 54 phone prefixes across 5 networks helped engineering fix mobile money routing in both countries.',
  ),
  description: t(
    'Je pars de ce que les clients signalent et je le vérifie dans les données de transaction. Avec l’équipe, je décide quoi corriger en premier, puis je mesure ce qui a changé pour les clients.',
    'I start from what customers report and check it against transaction data. With the team, I decide what to fix first, then I measure what changed for customers.',
  ),
  mobility: t('Cotonou, Bénin · Télétravail', 'Cotonou, Benin · Remote'),
  email: 'mrkpatinde@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adonis-kpatinde',
  photo: '/ma-photo.jpg',
  pdf: t('/cv/Adonis-Kpatinde-CV.pdf', '/en/cv/Adonis-Kpatinde-CV-EN.pdf'),
  availability: t(
    'Ouvert aux postes Product Ops et opérations de paiement, en télétravail',
    'Open to remote Product Ops and payment operations roles',
  ),
}

export const experience = [
  {
    title: t('Responsable Pays Support', 'Country Support Lead'),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t('Depuis nov. 2025', 'Nov 2025 to present'),
    bullets: [
      t(
        'Pilotage du portefeuille clients du Bénin et du Togo avec un score de santé (usage, volumes, satisfaction, tickets) et des appels réguliers, pour repérer tôt les comptes à risque.',
        'Run the client portfolio for Benin and Togo with a health score (usage, volumes, satisfaction, tickets) and regular client calls, to spot accounts at risk early.',
      ),
      t(
        'Suivi des remboursements avec MTN, Moov et Celtiis, et rapprochement de chaque confirmation avec un crédit, avec la Finance. Les entreprises récupèrent désormais leur argent plus vite.',
        'Followed refunds with MTN, Moov and Celtiis and matched each confirmation to a credit with Finance. Businesses now get their money back faster.',
      ),
      t(
        'Cartographie des préfixes par réseau, pour corriger les règles qui envoyaient des paiements vers le mauvais opérateur.',
        'Mapped phone prefixes to their networks so engineers could correct the rules sending payments to the wrong operator.',
      ),
      t(
        'Comparaison des frais de virement et de Mobile Money, nouveaux taux proposés dans un avenant et frais régularisés à partir de sa date d’effet.',
        'Compared bank transfer and mobile money fees, proposed new rates in a contract amendment and corrected fees from its effective date.',
      ),
      t(
        'Test du simulateur de frais PI-SPI et correction d’une erreur d’estimation annuelle avant le lancement.',
        'Tested the PI-SPI fee simulator and caught an error in the annual estimate before launch.',
      ),
      t(
        'Rédaction de tickets Jira, dont celui qui affiche l’heure de chaque validation sur les reçus de paiement.',
        'Wrote Jira tickets, including the fix that shows a timestamp for each payment approval on receipts.',
      ),
    ],
  },
  {
    title: t(
      'Sales Development Representative, Support et Onboarding',
      'Sales Development Representative, Support & Onboarding',
    ),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t('Févr. 2023 à oct. 2025', 'Feb 2023 to Oct 2025'),
    bullets: [
      t(
        'Onboarding de la plupart des comptes entreprises ouverts au Bénin et au Togo depuis 2024, et formation des équipes clientes à la plateforme.',
        'Onboarded most of the business accounts opened in Benin and Togo since 2024 and trained client teams on the platform.',
      ),
      t(
        'Cartographie du traitement des demandes dans HubSpot pour préparer le passage à Intercom.',
        'Mapped how the team handled requests in HubSpot to prepare the move to Intercom.',
      ),
      t(
        'Rapport trimestriel des coûts d’appels du support pour tous les marchés.',
        'Brought support call costs from every market into one quarterly report.',
      ),
    ],
  },
  {
    title: t('Commercial', 'Sales Representative'),
    company: 'Afro Intelligence',
    logo: 'afrointelligence.png',
    dates: t('2021 à 2022', '2021 to 2022'),
    bullets: [],
  },
  {
    title: t('Téléconseiller', 'Customer Service Advisor'),
    company: 'VIPP Interstis',
    logo: null,
    dates: t('2020 à 2021', '2020 to 2021'),
    bullets: [],
  },
  {
    title: t('Analyste fonctionnel', 'Functional Analyst'),
    company: 'ADS (ex-ASMA)',
    logo: null,
    dates: t('2017 à 2020', '2017 to 2020'),
    bullets: [
      t(
        'Spécifications fonctionnelles et cas de test pour SIGMA, la plateforme de suivi des microcrédits du Fonds national de la microfinance du Bénin.',
        'Wrote functional specifications and test cases for SIGMA, the microloan tracking platform of Benin’s National Microfinance Fund.',
      ),
    ],
  },
  {
    title: t('Conseiller technico-commercial', 'Technical Sales Advisor'),
    company: 'Moov Africa',
    logo: 'moov.png',
    dates: t('Juil. 2014 à sept. 2017', 'Jul 2014 to Sep 2017'),
    bullets: [],
  },
]
export const [currentRole, onboardingRole, afroRole, vippRole, sigmaRole, moovRole] = experience
export const selectedExperience = [currentRole, onboardingRole, sigmaRole]

export const education = [
  {
    title: t('Cartographie des processus avec BPMN', 'Process mapping with BPMN'),
    company: 'Université Jean Moulin Lyon 3, FUN MOOC',
    shortTitle: undefined as string | undefined,
    shortCompany: undefined as string | undefined,
    logo: 'lyon3.png',
    partnerLogo: 'fun.png',
    dates: '2026',
    description: t('Badge de formation', 'Course badge'),
  },
  {
    title: t('Informatique, systèmes, réseaux et sécurité', 'Computer Science, Systems, Networks and Security'),
    company: 'ESGIS, Cotonou',
    shortTitle: undefined as string | undefined,
    shortCompany: undefined as string | undefined,
    logo: 'esgis.png',
    partnerLogo: undefined as string | undefined,
    dates: t('2015 à 2016', '2015 to 2016'),
    description: t('Troisième année suivie', 'Third-year coursework'),
  },
  {
    title: t('DTS en téléinformatique', 'Higher Technician Diploma (DTS), Data Communications'),
    company: 'ESMT, Dakar',
    shortTitle: undefined as string | undefined,
    shortCompany: undefined as string | undefined,
    logo: 'esmt.webp',
    partnerLogo: undefined as string | undefined,
    dates: '2014',
    description: '',
  },
]
// Brand colors shown on hover. Notion and Forest Admin keep the text color.
export const tools = [
  ['jira', 'Jira', '#0052CC'],
  ['notion', 'Notion', ''],
  ['intercom', 'Intercom', '#1F8DED'],
  ['hubspot', 'HubSpot', '#FF7A59'],
  ['odoo', 'Odoo', '#714B67'],
  ['forest-admin', 'Forest Admin', ''],
  ['google-sheets', 'Google Sheets', '#34A853'],
  ['excel', 'Microsoft Excel', '#217346'],
  ['slack', 'Slack', '#4A154B'],
] as const

export const languageSkills = {
  title: t('Langues', 'Languages'),
  text: t('Français courant · Anglais intermédiaire', 'French, fluent · English, intermediate'),
}

export const skills: { title: string; text?: string }[] = [
  {
    title: t('Compétences', 'Skills'),
    text: t(
      'Analyse des échecs de paiement · Rapprochement des remboursements · Revues tarifaires · Spécifications fonctionnelles · Cas de test · Indicateurs produit · Cartographie BPMN',
      'Payment failure analysis · Refund reconciliation · Pricing reviews · Functional specifications · Test cases · Product metrics · BPMN process mapping',
    ),
  },
  { title: t('Outils', 'Tools') },
  languageSkills,
]

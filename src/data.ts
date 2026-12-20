import { lang, t } from './locale'
import metadata from './metadata.json'

export const profile = {
  name: 'Adonis Kpatindé',
  cvTitle: metadata['/'][lang][0].split(' — ')[1],
  role: t('Product Ops · Paiements', 'Product Ops · Payments', 'Product Ops · Pagos', 'Product Ops · Pagamentos'),
  intro: t(
    'Je travaille en Product Ops à Cotonou. Depuis 2023, j’améliore les outils que les entreprises utilisent pour payer par virement ou par Mobile Money. J’écoute d’abord les équipes qui s’en servent, puis je mesure ce qui change pour elles.',
    'I work in Product Ops in Cotonou. Since 2023, I’ve helped improve the tools businesses use for bank transfers and mobile money payments. I start with the people making those payments and measure what changes for them.',
    'Trabajo en Product Ops en Cotonou. Desde 2023, mejoro las herramientas que usan las empresas para hacer transferencias y pagos con dinero móvil. Empiezo por escuchar a quienes hacen esos pagos y mido qué cambia para ellos.',
    'Trabalho com Product Ops em Cotonou. Desde 2023, ajudo a melhorar as ferramentas que as empresas usam para fazer transferências e pagamentos com dinheiro móvel. Começo ouvindo quem faz esses pagamentos e meço o que muda no dia a dia dessas pessoas.',
  ),
  summary: t(
    'J’ai cartographié 54 préfixes sur 5 réseaux Mobile Money pour corriger le routage au Bénin et au Togo. Sur l’un de ces marchés, notre équipe a réduit le délai médian de remboursement de 3 jours à 1 jour.',
    'I mapped 54 phone prefixes across 5 mobile money networks to help fix payment routing in Benin and Togo. In one market, our team cut the median refund time from 3 days to 1.',
    'Identifiqué 54 prefijos de 5 redes de dinero móvil para corregir el enrutamiento en Benín y Togo. En uno de estos mercados, nuestro equipo redujo la mediana del plazo de reembolso de 3 días a 1.',
    'Mapeei 54 prefixos de 5 redes de dinheiro móvel para corrigir o roteamento no Benim e no Togo. Em um desses mercados, nossa equipe reduziu o prazo mediano de reembolso de 3 dias para 1.',
  ),
  signature: t(
    'J’écoute d’abord les équipes qui utilisent le produit, puis je mesure ce qui change pour elles.',
    'I start with the people making the payments and measure what changes for them.',
    'Empiezo por escuchar a quienes hacen los pagos y mido qué cambia para ellos.',
    'Começo ouvindo quem faz os pagamentos e meço o que muda no dia a dia dessas pessoas.',
  ),
  mobility: t('Cotonou, Bénin · Télétravail', 'Cotonou, Benin · Remote', 'Cotonou, Benín · En remoto', 'Cotonou, Benim · Trabalho remoto'),
  email: 'mrkpatinde@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adonis-kpatinde',
  photo: '/ma-photo.jpg',
  pdf: t(
    '/cv/Adonis-Kpatinde-CV.pdf',
    '/en/cv/Adonis-Kpatinde-CV-EN.pdf',
    '/es/cv/Adonis-Kpatinde-CV-ES.pdf',
    '/pt/cv/Adonis-Kpatinde-CV-PT.pdf',
  ),
  availability: t(
    'Ouvert au télétravail à l’international',
    'Open to remote roles worldwide',
    'Disponible para trabajar en remoto',
    'Disponível para trabalho remoto',
  ),
}

export const targetRoles = [
  t(
    'Product Operations Specialist',
    'Product Operations Specialist',
    'Especialista en operaciones de producto',
    'Especialista em operações de produto',
  ),
  t(
    'Payment Operations Specialist',
    'Payment Operations Specialist',
    'Especialista en operaciones de pago',
    'Especialista em operações de pagamento',
  ),
  t(
    'Product Operations Manager',
    'Product Operations Manager',
    'Gerente de operaciones de producto',
    'Gerente de operações de produto',
  ),
  t(
    'Product Support Specialist',
    'Product Support Specialist',
    'Especialista en soporte de producto',
    'Especialista em suporte de produto',
  ),
]

export const experience = [
  {
    title: t(
      'Responsable Pays Support',
      'Country Support Lead',
      'Responsable nacional de soporte',
      'Líder nacional de suporte',
    ),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t(
      'Depuis le 1er nov. 2025',
      'Nov 1, 2025 – Present',
      'Desde el 1 de nov. de 2025',
      'Desde 1º de nov. de 2025',
    ),
    bullets: [
      t(
        'Cartographié 54 préfixes sur 5 réseaux Mobile Money pour isoler la cause racine des échecs et déclencher le correctif de routage sur 2 marchés.',
        'Mapped 54 phone prefixes across 5 mobile money networks, pinpointing the root cause of payment failures and triggering a routing fix in 2 markets.',
        'Asocié 54 prefijos a 5 redes de dinero móvil para identificar el origen de los fallos y facilitar la corrección del enrutamiento en 2 mercados.',
        'Mapeei 54 prefixos em 5 redes de dinheiro móvel para identificar a causa das falhas e orientar a correção do roteamento em 2 mercados.',
      ),
      t(
        "Piloté la révision des tarifs de virement (benchmark Mobile Money, proposition d'avenant, régularisation des frais à la date d'effet).",
        'Led a review of bank transfer fees, benchmarked mobile money rates, proposed a contract amendment and adjusted fees from its effective date.',
        'Lideré la revisión de las comisiones por transferencia frente a las de dinero móvil, propuse una adenda y ajusté las comisiones desde su entrada en vigor.',
        'Liderei a revisão das tarifas de transferência em comparação com as de dinheiro móvel. Propus um aditivo e ajustei as tarifas desde o início da vigência.',
      ),
      t(
        'Structuré le suivi inter-opérateurs (MTN, Moov, Celtiis) et le rapprochement Finance, réduisant le délai médian de remboursement de 3 j à 1 j (janv.–sept. 2026).',
        'Streamlined refund tracking with MTN, Moov and Celtiis and reconciled credits with Finance, cutting median refund time from 3 days to 1 day (Jan–Sep 2026).',
        'Coordiné el seguimiento con MTN, Moov y Celtiis y la conciliación con Finanzas. La mediana del plazo de reembolso pasó de 3 días a 1 día (ene.–sept. 2026).',
        'Coordenei o acompanhamento com MTN, Moov e Celtiis e a conciliação com a equipe financeira. O prazo mediano de reembolso caiu de 3 dias para 1 dia (jan.–set. 2026).',
      ),
      t(
        'Documenté 13 tickets Jira en 2026, dont une anomalie de signature sur les reçus, permettant la vérification horodatée de chaque validation.',
        'Documented 13 Jira tickets in 2026, including a receipt signature issue. The fix lets users verify the timestamp of each approval.',
        'Documenté 13 incidencias en Jira en 2026, entre ellas un error de firma en los recibos. La corrección permite verificar la fecha y hora de cada aprobación.',
        'Registrei 13 chamados no Jira em 2026, incluindo uma falha na assinatura dos comprovantes. A correção permite conferir a data e a hora de cada aprovação.',
      ),
      t(
        'Validé le simulateur PI-SPI sur 3 marchés et corrigé un écart de calcul annuel avant le lancement de la campagne.',
        'Validated the PI-SPI fee simulator in 3 markets and corrected an annual calculation error before the campaign launched.',
        'Validé el simulador de comisiones de PI-SPI en 3 mercados y corregí un error de cálculo anual antes de la campaña.',
        'Validei o simulador de tarifas do PI-SPI em 3 mercados e corrigi um erro no cálculo anual antes da campanha.',
      ),
    ],
  },
  {
    title: t(
      'Sales Development Representative, Customer Support et Onboarder',
      'Sales Development Representative, Support & Onboarding',
      'Desarrollo comercial, soporte e incorporación de clientes',
      'Desenvolvimento comercial, suporte e integração de clientes',
    ),
    company: 'Julaya',
    logo: 'julaya.png',
    dates: t(
      '9 févr. 2023 – 31 oct. 2025',
      'Feb 9, 2023 – Oct 31, 2025',
      '9 feb. 2023 – 31 oct. 2025',
      '9 fev. 2023 – 31 out. 2025',
    ),
    bullets: [
      t(
        'Formé les équipes clientes et étendu le suivi des activations de comptes à un second marché.',
        'Trained client teams and expanded account activation tracking to a second market.',
        'Capacité a los equipos de las empresas clientes y amplié el seguimiento de la activación de cuentas a un segundo mercado.',
        'Treinei as equipes dos clientes e ampliei o acompanhamento da ativação de contas para um segundo mercado.',
      ),
      t(
        'Cartographié les processus de support pour préparer la migration de HubSpot vers Intercom.',
        'Mapped support workflows for the migration from HubSpot to Intercom.',
        'Mapeé los procesos de soporte para preparar la migración de HubSpot a Intercom.',
        'Mapeei os processos de suporte para preparar a migração do HubSpot para o Intercom.',
      ),
    ],
  },
  {
    title: t(
      'Représentant commercial',
      'Sales Representative',
      'Representante comercial',
      'Representante comercial',
    ),
    company: 'Afro Intelligence',
    logo: 'afrointelligence.png',
    dates: t('Juil. – déc. 2022', 'Jul – Dec 2022', 'Jul. – dic. 2022', 'Jul. – dez. 2022'),
    bullets: [],
  },
  {
    title: t(
      'Analyste fonctionnel',
      'Functional Analyst',
      'Analista funcional',
      'Analista funcional',
    ),
    company: 'Advanced Digital Services (ex-ASMA)',
    logo: null,
    dates: '2019 – 2021',
    bullets: [
      t(
        'Rédigé les spécifications fonctionnelles de SIGMA, plateforme de suivi des microcrédits.',
        'Wrote functional specifications for SIGMA, a microloan tracking platform.',
        'Redacté las especificaciones funcionales de SIGMA, una plataforma de seguimiento de microcréditos.',
        'Escrevi as especificações funcionais do SIGMA, uma plataforma de acompanhamento de microcréditos.',
      ),
      t(
        'Mené les tests fonctionnels avec les développeurs avant la mise en production.',
        'Conducted functional tests with developers before release.',
        'Realicé pruebas funcionales con los desarrolladores antes de la puesta en producción.',
        'Realizei testes funcionais com os desenvolvedores antes da entrada em produção.',
      ),
    ],
  },
  {
    title: t(
      'Conseiller technico-commercial',
      'Technical Sales Advisor',
      'Asesor técnico comercial',
      'Consultor técnico comercial',
    ),
    company: 'Moov Africa',
    logo: 'moov.png',
    dates: t(
      'Juil. 2014 – sept. 2017',
      'Jul 2014 – Sep 2017',
      'Jul. 2014 – sept. 2017',
      'Jul. 2014 – set. 2017',
    ),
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
      'Introducción al mapeo de procesos de negocio con BPMN',
      'Introdução ao mapeamento de processos de negócio com BPMN',
    ),
    company: 'Université Jean Moulin Lyon 3 / FUN MOOC',
    shortTitle: t(
      'Cartographie des processus avec BPMN',
      'Process mapping with BPMN',
      'Mapeo de procesos con BPMN',
      'Mapeamento de processos com BPMN',
    ),
    shortCompany: 'Lyon 3 / FUN MOOC',
    logo: 'lyon3.png',
    partnerLogo: 'fun.png',
    dates: '2026',
    description: t('Badge de formation', 'Course badge', 'Insignia del curso', 'Distintivo do curso'),
  },
  {
    title: t(
      'Informatique, systèmes, réseaux et sécurité',
      'Computer Science, Systems, Networks and Security',
      'Informática, sistemas, redes y seguridad',
      'Informática, sistemas, redes e segurança',
    ),
    company: 'ESGIS',
    logo: 'esgis.png',
    dates: '2015 – 2016',
    description: t(
      'Études en troisième année',
      'Third-year studies',
      'Estudios de tercer año',
      'Estudos de terceiro ano',
    ),
  },
  {
    title: t(
      'DTS en téléinformatique',
      'DTS in Data Communications',
      'DTS en teleinformática',
      'DTS em teleinformática',
    ),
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

export const languageSkills = {
  title: t(
    'Langues parlées et écrites',
    'Spoken and written languages',
    'Idiomas hablados y escritos',
    'Idiomas falados e escritos',
  ),
  text: t(
    'Français courant · Anglais intermédiaire',
    'Fluent French · Intermediate English',
    'Francés fluido · Inglés intermedio',
    'Francês fluente · Inglês intermediário',
  ),
}

export const skills: { title: string; text?: string }[] = [
  {
    title: t('Compétences', 'Skills', 'Competencias', 'Competências'),
    text: t(
      'Analyse des échecs de paiement · Suivi des indicateurs · Tarification · Spécifications fonctionnelles · Tests · Gestion des incidents · Cartographie BPMN',
      'Payment failure analysis · Performance metrics · Pricing · Functional specifications · Testing · Incident management · BPMN process mapping',
      'Análisis de fallos de pago · Seguimiento de indicadores · Tarifas · Especificaciones funcionales · Pruebas · Gestión de incidentes · Mapeo de procesos con BPMN',
      'Análise de falhas de pagamento · Monitoramento de indicadores · Tarifas · Especificações funcionais · Testes · Gestão de incidentes · Mapeamento de processos com BPMN',
    ),
  },
  { title: t('Outils', 'Tools', 'Herramientas', 'Ferramentas') },
  languageSkills,
]

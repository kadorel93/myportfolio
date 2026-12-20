import { t } from './locale'

export const profile = {
  name: 'Adonis Kpatindé',
  cvTitle: t(
    'Product Ops | Paiements B2B et Mobile Money',
    'Product Ops | B2B Payments and Mobile Money',
    'Product Ops | Pagos B2B y dinero móvil',
    'Product Ops | Pagamentos B2B e dinheiro móvel',
  ),
  role: t('Product Ops · Paiements', 'Product Ops · Payments', 'Product Ops · Pagos', 'Product Ops · Pagamentos'),
  intro: t(
    'Je travaille en Product Ops à Cotonou. Depuis 2023, j’ai aidé à fiabiliser les paiements Mobile Money, à revoir les frais de virement et à accélérer les remboursements. Je repère les problèmes récurrents dans les retours clients, puis j’analyse les transactions pour voir combien d’entreprises sont concernées. Avec l’équipe, je définis les priorités du produit, puis je mesure ce qui change pour les clients.',
    'I work in Product Ops in Cotonou. Since 2023, I’ve helped make mobile money payments more reliable, review transfer fees and speed up refunds. I look for recurring problems in customer feedback and use transaction data to see how many businesses they affect. We use that to set product priorities, then measure what changes for customers.',
    'Trabajo en Product Ops en Cotonú. Desde 2023, he ayudado a mejorar la fiabilidad de los pagos con dinero móvil, revisar las comisiones por transferencia y agilizar los reembolsos. Busco problemas recurrentes en los comentarios de los clientes y analizo las transacciones para saber a cuántas empresas afectan. Con el equipo, defino las prioridades del producto y luego mido qué cambia para los clientes.',
    'Trabalho com Product Ops em Cotonou. Desde 2023, ajudei a tornar os pagamentos com dinheiro móvel mais confiáveis, a rever as tarifas de transferência e a agilizar os reembolsos. Identifico problemas recorrentes nos relatos dos clientes e analiso as transações para saber quantas empresas são afetadas. Com a equipe, defino as prioridades do produto e depois meço o que muda para os clientes.',
  ),
  summary: t(
    'Depuis 2023, je travaille sur les paiements B2B en Afrique de l’Ouest. Mon analyse de 54 préfixes sur 5 réseaux a aidé à corriger le routage au Bénin et au Togo. Sur l’un de ces marchés, notre équipe a ramené le délai médian de remboursement de 3 jours à 1 jour entre 2025 et les neuf premiers mois de 2026.',
    'Since 2023, I’ve worked on B2B payments in West Africa. My analysis of 54 phone prefixes across 5 networks helped fix routing in Benin and Togo. In one market, our team cut the median refund time from 3 days to 1 day between 2025 and the first nine months of 2026.',
    'Desde 2023 trabajo en pagos B2B en África Occidental. Mi análisis de 54 prefijos de 5 redes ayudó a corregir el enrutamiento en Benín y Togo. En uno de esos mercados, redujimos la mediana del plazo de reembolso de 3 días a 1 día entre 2025 y los primeros nueve meses de 2026.',
    'Desde 2023, trabalho com pagamentos B2B na África Ocidental. Minha análise de 54 prefixos de 5 redes ajudou a corrigir o roteamento no Benim e no Togo. Em um desses mercados, reduzimos o prazo mediano de reembolso de 3 dias para 1 dia entre 2025 e os primeiros nove meses de 2026.',
  ),
  collaboration: t(
    'Je peux travailler avec les équipes de fintechs et de startups, y compris celles qu’accompagnent les fonds d’investissement et les venture studios.',
    'I can work directly with fintech and startup teams, including those backed by investment funds and venture studios.',
    'Puedo trabajar con equipos de fintechs y startups, incluidos los que cuentan con el apoyo de fondos de inversión y venture studios.',
    'Posso trabalhar com equipes de fintechs e startups, inclusive as que recebem apoio de fundos de investimento e venture studios.',
  ),
  description: t(
    'Je pars de ce que les clients me racontent et je vérifie ce que montrent les transactions. Avec l’équipe, je choisis le problème à traiter en priorité, puis je mesure ce qui change pour les clients.',
    'I start with what customers tell me and check it against the transaction data. Together with the team, I decide what to fix first and measure what changes for customers.',
    'Empiezo por escuchar a los clientes y contrasto lo que me cuentan con los datos de las transacciones. Con el equipo, decido qué resolver primero y mido qué cambia para los clientes.',
    'Começo ouvindo os clientes e comparo o que eles me contam com os dados das transações. Com a equipe, decido o que resolver primeiro e avalio o que mudou para os clientes.',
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
        'Pour chaque préfixe, j’ai identifié le réseau attendu. Les développeurs ont utilisé ce relevé pour corriger les règles qui envoyaient des paiements au mauvais opérateur.',
        'Mapped phone prefixes to their networks so engineers could correct the rules sending payments to the wrong operator.',
        'Asocié cada prefijo con su red para que los desarrolladores pudieran identificar y corregir las reglas que enviaban las transferencias al operador equivocado.',
        'Associei cada prefixo à rede esperada para que os desenvolvedores identificassem e corrigissem as regras que enviavam transferências à operadora errada.',
      ),
      t(
        'J’ai coordonné les remboursements avec MTN, Moov et Celtiis. Avec la Finance, j’ai vérifié que les entreprises avaient bien reçu les fonds.',
        'Tracked refunds with MTN, Moov and Celtiis. Worked with Finance to match each provider’s confirmation to a credit in the business’s account.',
        'Coordiné el seguimiento de los reembolsos con MTN, Moov y Celtiis. Con el equipo de finanzas, verifiqué que cada importe confirmado se hubiera abonado en la cuenta de la empresa.',
        'Coordenei os reembolsos com a MTN, a Moov e a Celtiis. Com a equipe financeira, conferi se os valores confirmados pelas operadoras tinham sido creditados na conta da empresa.',
      ),
      t(
        'J’ai comparé les frais des virements à ceux du Mobile Money, proposé de nouveaux taux par avenant et régularisé les frais facturés à compter de la date convenue.',
        'Compared bank transfer and mobile money fees, proposed new rates in a contract amendment and corrected charges from the agreed date.',
        'Comparé las comisiones por transferencias bancarias y pagos con dinero móvil, propuse nuevas tarifas y ajusté los importes cobrados desde la fecha acordada.',
        'Comparei as tarifas de transferências bancárias e de pagamentos por dinheiro móvel, propus novas taxas e ajustei as cobranças a partir da data acordada.',
      ),
      t(
        'En testant le simulateur de frais PI-SPI sur 3 marchés, j’ai repéré une erreur de calcul annuel. Nous l’avons corrigée avant le lancement de la campagne.',
        'Tested the PI-SPI fee simulator across 3 markets and caught an error in the annual estimate. We corrected it before the campaign launched.',
        'Probé el simulador de comisiones de PI-SPI en 3 mercados y detecté un error en el cálculo anual. Lo corregimos antes de lanzar la campaña.',
        'Testei o simulador de tarifas do PI-SPI em 3 mercados e identifiquei um erro na estimativa anual. Corrigimos o cálculo antes do lançamento da campanha.',
      ),
      t(
        'Mon signalement dans Jira a permis d’horodater chaque validation sur les reçus de paiement.',
        'Reported a receipt issue in Jira. Businesses can now verify the date and time of each payment approval.',
        'Documenté en Jira un error en los recibos de pago. Las empresas ya pueden comprobar la fecha y la hora de cada aprobación.',
        'Registrei no Jira uma falha nos comprovantes de pagamento. As empresas agora podem verificar a data e a hora de cada aprovação.',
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
        'J’ai formé les équipes clientes et étendu le suivi de l’activation des comptes à un deuxième marché.',
        'Trained client teams and expanded account activation tracking to a second market.',
        'Formé a clientes y amplié el seguimiento de la activación de cuentas a otro mercado.',
        'Treinei as equipes dos clientes e ampliei o acompanhamento da ativação de contas para um segundo mercado.',
      ),
      t(
        'J’ai décrit les étapes de traitement des demandes clients pour préparer le passage de HubSpot à Intercom.',
        'Mapped how the team handled customer requests to prepare the move from HubSpot to Intercom.',
        'Documenté los procesos de atención al cliente para migrar de HubSpot a Intercom.',
        'Mapeei as etapas de atendimento ao cliente para preparar a migração do HubSpot para o Intercom.',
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
        'J’ai rédigé les spécifications de SIGMA, plateforme de suivi des microcrédits, et testé les évolutions avec les développeurs avant leur mise en production.',
        'Wrote functional specifications for SIGMA, a microloan tracking platform, and tested changes with developers before release.',
        'Redacté las especificaciones de SIGMA, una plataforma de seguimiento de microcréditos, y probé los cambios con los desarrolladores antes de su puesta en producción.',
        'Escrevi as especificações do SIGMA, plataforma de acompanhamento de microcréditos, e testei as mudanças com os desenvolvedores antes da entrada em produção.',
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
      'Analyse des échecs de paiement · Rapprochement des remboursements · Tarification · Suivi des indicateurs produit · Spécifications fonctionnelles · Tests · Cartographie BPMN',
      'Payment failure analysis · Refund reconciliation · Pricing · Product metrics · Functional specifications · Testing · BPMN process mapping',
      'Análisis de fallos de pago · Conciliación de reembolsos · Tarifas · Métricas de producto · Especificaciones funcionales · Pruebas · Mapeo de procesos con BPMN',
      'Análise de falhas nos pagamentos · Conciliação de reembolsos · Tarifas · Métricas de produto · Especificações funcionais · Testes · Mapeamento de processos com BPMN',
    ),
  },
  { title: t('Outils', 'Tools', 'Herramientas', 'Ferramentas') },
  languageSkills,
]

import { lang, t, localize, illustration, canonicalPath } from './locale'
import { Tools } from './Tools'
import {
  flagship,
  pricingCase,
  refundsCase,
  sigmaCase,
  simulator,
  receipt,
  aliases,
  migration,
  callCosts,
} from './projects'
import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  profile,
  experience,
  currentRole,
  onboardingRole,
  sigmaRole,
  education,
  skills,
  targetRoles,
} from './data'
import { AvailabilityDot, openContact } from './Nav'
import { DashboardPreview } from './DashboardPreview'
import { CotonouCaption, Time } from './Cotonou'
import { printResume } from './Resume'
import './home.css'

const appear = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { type: 'spring', bounce: 0, duration: 0.5 },
} as const

function LinkedIn() {
  return (
    <a
      className="linkedin"
      href={profile.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(
        `Profil LinkedIn · ${profile.name} (nouvel onglet)`,
        `LinkedIn profile · ${profile.name} (opens in a new tab)`,
        `Perfil de LinkedIn · ${profile.name} (nueva pestaña)`,
        `Perfil do LinkedIn · ${profile.name} (nova aba)`,
      )}
    >
      <img src="/tools/linkedin.svg" width="17" height="17" alt="" /> LinkedIn <Icon name="arrow" />
    </a>
  )
}

function Links() {
  return (
    <div className="socials flex flex-wrap gap-x-[24px]">
      <a href={'mailto:' + profile.email}>{profile.email}</a>
      <LinkedIn />
    </div>
  )
}

function Icon({ name }: { name: string }) {
  return (
    <span aria-hidden className="glyph" style={{ maskImage: 'url(/icons/' + name + '.svg)' }} />
  )
}

function PdfLink({ hero = false }: { hero?: boolean }) {
  return (
    <motion.a
      id={hero ? 'cv' : undefined}
      className={hero ? 'pill' : 'pill outline-pill'}
      href={profile.pdf}
      download
      whileTap={{ scale: 0.97 }}
    >
      {hero
        ? t('Télécharger mon CV (PDF)', 'Download Resume', 'Descargar CV (PDF)', 'Baixar currículo (PDF)')
        : t('CV PDF', 'Download Resume', 'CV en PDF', 'Currículo em PDF')}
    </motion.a>
  )
}

function Hero() {
  const { scrollY } = useScroll()
  const parallax = useTransform(scrollY, [0, 1000], [0, 80])
  const reduced = useReducedMotion()
  return (
    <section className="hero relative overflow-clip">
      <figure className="portrait">
        <motion.img
          style={{ y: reduced ? 0 : parallax }}
          className="size-full object-cover object-top"
          fetchPriority="high"
          src={profile.photo}
          alt={profile.name}
        />
        <CotonouCaption />
      </figure>
      <div className="hero-inner frame">
        <div className="hero-text flex flex-col items-start gap-[20px]">
          <motion.p {...appear} className="profession">
            {profile.role}
          </motion.p>
          <h1 aria-label={profile.name}>
            {profile.name.split(' ').map((word, index) => (
              <span aria-hidden key={word}>
                {index > 0 && ' '}
                <span className="whitespace-nowrap">
                  {Array.from(word).map((letter, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.52,
                        delay: 0.022 * (i + index * 6),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              </span>
            ))}
          </h1>
          <motion.p {...appear} className="status flex items-center gap-[8px]">
            <AvailabilityDot />
            <span>{profile.availability}</span>
          </motion.p>
          <motion.p {...appear} className="intro">
            {profile.intro}
          </motion.p>
          <motion.div {...appear} className="payment-results">
            <a href={localize(flagship.href)}>
              <strong>{t('2 marchés', '2 markets', '2 mercados', '2 mercados')}</strong>
              <span>{t(
                'Routage Mobile Money corrigé au Bénin et au Togo',
                'Mobile money routing fixed in Benin and Togo',
                'Enrutamiento de dinero móvil corregido en Benín y Togo',
                'Roteamento de dinheiro móvel corrigido no Benim e no Togo',
              )}</span>
            </a>
            <a href={localize(refundsCase.href)}>
              <strong>{t('3 jours → 1 jour', '3 days → 1 day', '3 días → 1 día', '3 dias → 1 dia')}</strong>
              <span>{t(
                'Délai médian de remboursement sur un marché',
                'Median refund time in one market',
                'Mediana del plazo de reembolso en un mercado',
                'Prazo mediano de reembolso em um mercado',
              )}</span>
            </a>
          </motion.div>
          <motion.div {...appear}>
            <Links />
          </motion.div>
          <motion.div {...appear} className="hero-actions flex flex-wrap gap-[12px]">
            <PdfLink hero />
            <motion.a
              className="pill outline-pill"
              href={'mailto:' + profile.email}
              whileTap={{ scale: 0.97 }}
            >
              {t('M’écrire', 'Email me', 'Escríbeme', 'Escreva-me')}
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const highlights = [
  {
    project: flagship,
    skill: t('Diagnostic technique', 'Troubleshooting', 'Diagnóstico técnico', 'Diagnóstico técnico'),
    title: t(
      'Routage Mobile Money',
      'Mobile money routing',
      'Enrutamiento de dinero móvil',
      'Roteamento de dinheiro móvel',
    ),
    result: flagship.metric,
    summary: t(
      'cartographiés pour corriger le routage au Bénin et au Togo.',
      'mapped to fix routing in Benin and Togo.',
      'identificados para corregir el enrutamiento en Benín y Togo.',
      'mapeados para corrigir o roteamento no Benim e no Togo.',
    ),
  },
  {
    project: refundsCase,
    skill: t('Suivi opérationnel', 'Operations', 'Seguimiento operativo', 'Operações'),
    title: t(
      'Réduire les délais de remboursement',
      'Reducing refund times',
      'Reducir los plazos de reembolso',
      'Redução do prazo de reembolso',
    ),
    result: t('3 j → 1 j', '3 days → 1 day', '3 días → 1 día', '3 dias → 1 dia'),
    summary: t(
      'pour le délai médian de remboursement grâce au suivi avec les opérateurs et la Finance.',
      'for the median refund time after introducing joint tracking with providers and Finance.',
      'de mediana del plazo de reembolso gracias al seguimiento con los operadores y el equipo financiero.',
      'para o prazo mediano de reembolso após o acompanhamento com as operadoras e a equipe financeira.',
    ),
  },
  {
    project: pricingCase,
    skill: t('Analyse tarifaire', 'Pricing analysis', 'Análisis de tarifas', 'Análise de tarifas'),
    title: t(
      'Revoir les tarifs des virements sortants',
      'Revising outgoing transfer fees',
      'Revisar las comisiones por transferencias salientes',
      'Revisão das tarifas de transferências enviadas',
    ),
    result: pricingCase.metric,
    summary: t(
      'à compter de la date d’effet de l’avenant.',
      'from the effective date of the contract amendment.',
      'a partir de la entrada en vigor de la adenda.',
      'a partir da data de vigência do aditivo.',
    ),
  },
  {
    project: sigmaCase,
    skill: t('Analyse fonctionnelle', 'Functional analysis', 'Análisis funcional', 'Análise funcional'),
    title: t(
      'SIGMA · Suivi des microcrédits',
      'SIGMA · Microloan tracking',
      'SIGMA · Seguimiento de microcréditos',
      'SIGMA · Acompanhamento de microcréditos',
    ),
    result: sigmaCase.metric,
    summary: t(
      'fonctionnels avec les développeurs avant la mise en production.',
      'with engineers before the platform went live.',
      'con el equipo de desarrollo antes del lanzamiento.',
      'com a equipe de desenvolvimento antes do lançamento.',
    ),
  },
]

function Card({ project, skill, title, result, summary }: (typeof highlights)[number]) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1])
  const reduced = useReducedMotion()
  return (
    <motion.a
      {...appear}
      href={localize(project.href)}
      className="card flex flex-col gap-[14px]"
      whileHover="zoom"
      whileFocus="zoom"
    >
      <div className="cover relative overflow-hidden aspect-[4/3]" ref={ref}>
        <motion.div
          className="size-full"
          variants={{ zoom: { scale: reduced ? 1 : 1.025 } }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0 }}
        >
          <motion.img
            className="cover-img size-full object-cover"
            alt={project.alt}
            style={{ scale: reduced ? 1 : scale }}
            src={illustration(project.image)}
          />
        </motion.div>
      </div>
      <p className="meta">
        {skill} · {project.year}
      </p>
      <h3>{title}</h3>
      <p>
        <strong>{result}</strong> <span className="secondary">{summary}</span>
      </p>
    </motion.a>
  )
}

function SelectedWork() {
  return (
    <section id="work" className="block-section">
      <div className="frame ruled work-layout">
        <motion.h2 {...appear} className="section-title" id="expertise">
          {t('Études de cas', 'Case studies', 'Casos prácticos', 'Estudos de caso')}
        </motion.h2>
        <div className="work-content">
          <div className="projects grid">
            {highlights.map((item) => (
              <Card key={item.project.href} {...item} />
            ))}
          </div>
          <div className="other-projects">
            <motion.h3 {...appear}>
              {t(
                'Autres réalisations & Prototype',
                'More projects & prototype',
                'Otros proyectos y prototipo',
                'Outros projetos e protótipo',
              )}
            </motion.h3>
            <div className="other-grid grid">
              {[
                [
                  simulator.href,
                  t(
                    'Simulateur PI-SPI',
                    'PI-SPI fee simulator',
                    'Simulador de comisiones PI-SPI',
                    'Simulador de tarifas do PI-SPI',
                  ),
                  t('Tests fonctionnels', 'Functional testing', 'Pruebas funcionales', 'Testes funcionais'),
                ],
                [
                  receipt.href + '#spec',
                  t(
                    'Spécification du reçu',
                    'Receipt specification',
                    'Especificación del recibo',
                    'Especificação do comprovante',
                  ),
                  t(
                    'Validation des paiements',
                    'Payment approvals',
                    'Aprobación de pagos',
                    'Aprovação de pagamentos',
                  ),
                ],
                [
                  '/tableau-de-bord',
                  t(
                    'Tableau de bord interactif',
                    'Interactive dashboard',
                    'Panel interactivo',
                    'Painel interativo',
                  ),
                  t('Données fictives', 'Simulated data', 'Datos ficticios', 'Dados fictícios'),
                ],
              ].map(([href, label, description]) => (
                <motion.a
                  key={href}
                  {...appear}
                  className={
                    'more-row ruled' + (href === '/tableau-de-bord' ? ' dashboard-link' : '')
                  }
                  href={localize(href)}
                >
                  <div>
                    <strong>{label}</strong>
                    <p className="secondary">{description}</p>
                  </div>
                  {href === '/tableau-de-bord' && <DashboardPreview />}
                  <Icon name="arrow" />
                </motion.a>
              ))}
            </div>
          </div>
          <motion.p {...appear} className="project-note meta">
            {t(
              "Indicateurs opérationnels arrêtés au T4 2026 (détail des fenêtres d'analyse dans chaque étude de cas).",
              'Operational metrics as of Q4 2026 (see each case study for the reporting period).',
              'Indicadores operativos al cierre del cuarto trimestre de 2026. Cada caso detalla el período de análisis.',
              'Indicadores operacionais do quarto trimestre de 2026. Cada estudo informa o período de análise.',
            )}
          </motion.p>
        </div>
      </div>
    </section>
  )
}

type Role = (typeof experience)[number] | (typeof education)[number]

function Entry({
  item,
  children,
  dates = item.dates,
}: {
  item: Role
  children: ReactNode
  dates?: string
}) {
  return (
    <motion.li {...appear} className="entry">
      <div className="entry-meta">
        <span className="org-mark" data-logo={item.logo} aria-hidden="true">
          {item.logo ? (
            <img src={`/organisations/${item.logo}`} loading="lazy" width="40" height="40" alt="" />
          ) : (
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <rect x="2" y="7" width="20" height="14" rx="3" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 11a19 19 0 0 0 20 0M12 13v3" />
            </svg>
          )}
          {'partnerLogo' in item && item.partnerLogo && (
            <img
              className="org-partner"
              loading="lazy"
              src={`/organisations/${item.partnerLogo}`}
              width="18"
              height="18"
              alt=""
            />
          )}
        </span>
        <div className="meta">
          <p>{dates}</p>
          {item === currentRole && (
            <p
              className="accent role-result"
              title={t(
                'Intercom · Du 1er janvier au 7 décembre 2026',
                'Intercom · January 1 to December 7, 2026',
                'Intercom · Del 1 de enero al 7 de diciembre de 2026',
                'Intercom · De 1º de janeiro a 7 de dezembro de 2026',
              )}
            >
              {t(
                'Résolution en 1 h 25 en moyenne',
                '1 h 25 min average resolution time',
                'Resolución media en 1 h 25 min',
                'Resolução média em 1 h 25 min',
              )}
            </p>
          )}
        </div>
      </div>
      <div className="entry-body">{children}</div>
    </motion.li>
  )
}

function Journey() {
  return (
    <section id="experience" className="block-section">
      <div className="frame ruled">
        <motion.h2 {...appear} className="section-title">
          {t('Parcours', 'Experience', 'Experiencia', 'Experiência')}
        </motion.h2>
        <ol className="timeline">
          {experience.map((item) => {
            if (item === currentRole)
              return (
                <Entry key={item.title} item={item} dates={flagship.year}>
                  <h3>
                    {item.company} — {item.title}
                  </h3>
                  <p className="secondary body-copy">
                    {t(
                      'Support B2B en solo sur deux marchés · Liaison opérateurs/Finance · Référent technique ',
                      'Solo B2B support in two markets · Operator and Finance liaison · Technical contact for ',
                      'Responsable único del soporte B2B en dos mercados · Coordinación con operadores y finanzas · Referente técnico de ',
                      'Responsável pelo suporte B2B em dois mercados · Coordenação com operadoras e equipe financeira · Referência técnica em ',
                    )}
                    <a
                      href={localize(aliases.href)}
                      aria-label={t(
                        'PI-SPI · Gestion des alias',
                        'PI-SPI · Managing aliases',
                        'PI-SPI · Gestión de alias',
                        'PI-SPI · Gestão de identificadores',
                      )}
                    >
                      PI-SPI
                    </a>
                  </p>
                  <a className="role-case" href={localize('/#work')}>
                    {t(
                      'Voir les études de cas',
                      'View case studies',
                      'Ver los casos prácticos',
                      'Ver estudos de caso',
                    )}
                  </a>
                </Entry>
              )
            if (item === onboardingRole)
              return (
                <Entry
                  key={item.title}
                  item={item}
                  dates={t(
                    'Févr. 2023 – oct. 2025',
                    'Feb 2023 – Oct 2025',
                    'Feb. 2023 – oct. 2025',
                    'Fev. 2023 – out. 2025',
                  )}
                >
                  <h3>
                    {item.company} — {t(
                      'SDR & Onboarder',
                      'SDR & Onboarding',
                      'SDR e incorporación de clientes',
                      'SDR e integração de clientes',
                    )}
                  </h3>
                  <p className="secondary body-copy">
                    <a href={localize(migration.href)}>
                      {t('Migration du support', 'Support migration', 'Migración del soporte', 'Migração do suporte')}
                    </a>
                    {' · '}
                    <a href={localize(callCosts.href)}>{t('Coûts d’appels', 'Call costs', 'Costes de llamadas', 'Custos das chamadas')}</a>
                  </p>
                </Entry>
              )
            if (item === sigmaRole)
              return (
                <Entry key={item.title} item={item}>
                  <h3>ADS — {item.title}</h3>
                  <p className="secondary body-copy">
                    {t(
                      'SIGMA · Suivi des microcrédits',
                      'SIGMA · Microloan tracking',
                      'SIGMA · Seguimiento de microcréditos',
                      'SIGMA · Acompanhamento de microcréditos',
                    )}
                  </p>
                </Entry>
              )
            return (
              <Entry key={item.title} item={item}>
                <h3>
                  {item.company} — {item.title}
                </h3>
              </Entry>
            )
          })}
        </ol>
      </div>
      <div className="frame education ruled" id={t('formation', 'education', 'formacion', 'formacao')}>
        <motion.h2 {...appear} className="section-title">
          {t('Formation', 'Education', 'Formación', 'Formação')}
        </motion.h2>
        <ol className="timeline">
          {education.map((item) => (
            <Entry key={item.title} item={item}>
              <p>
                <strong>{item.shortTitle ?? item.title}</strong>
              </p>
              <p className="secondary">
                {item.shortCompany ?? item.company}
                {item.description && ' · ' + item.description}
              </p>
            </Entry>
          ))}
        </ol>
      </div>
    </section>
  )
}

function SkillsAndContact() {
  return (
    <section id={t('competences', 'skills', 'competencias', 'competencias')} className="block-section closing">
      <div className="frame ruled">
        <div className="skills-grid">
          {skills.map(({ title, text }, i) => (
            <motion.div
              key={title}
              id={!text ? t('outils', 'tools', 'herramientas', 'ferramentas') : undefined}
              {...appear}
              className="skill"
            >
              <h2 className="flex items-center gap-[10px]">
                <Icon name={['bulb', 'tool', 'languages'][i]} />
                {title}
              </h2>
              {text ? <p className="body-copy">{text}</p> : <Tools />}
            </motion.div>
          ))}
        </div>
        <div className="ruled index-grid" id="contact">
          <motion.h2 {...appear}>
            {t(
              'Travailler ensemble à distance',
              'Working together remotely',
              'Trabajar juntos a distancia',
              'Trabalho em equipe a distância',
            )}
          </motion.h2>
          <div className="flex flex-col gap-[24px]">
            <motion.p {...appear} className="body-copy remote-work">
              {t(
                'Je décris dans Jira le problème, le résultat attendu et les tests à effectuer. Même avec le décalage horaire, l’équipe peut avancer sans attendre une réunion.',
                'I document the issue, expected behaviour and test cases in Jira. Teammates in other time zones can pick up the work without waiting for a meeting.',
                'En Jira describo el problema, el resultado esperado y las pruebas necesarias. Así, el equipo puede avanzar desde cualquier zona horaria sin esperar a una reunión.',
                'Registro no Jira o problema, o resultado esperado e os testes necessários. Mesmo em fusos horários diferentes, a equipe pode avançar sem esperar por uma reunião.',
              )}
              <a href={localize(receipt.href + '#spec')}>
                {t(
                  'Voir un exemple sur les reçus de paiement',
                  'See a payment receipt example',
                  'Ver un ejemplo de recibo de pago',
                  'Ver um exemplo de comprovante de pagamento',
                )}
              </a>
            </motion.p>
            <motion.div {...appear} className="contact-row flex justify-between items-center">
              <div className="contact-info">
                <Links />
                <p className="meta">{profile.mobility}</p>
              </div>
              <div className="contact-actions flex flex-wrap gap-[12px]">
                <motion.button
                  className="pill"
                  type="button"
                  onClick={openContact}
                  whileTap={{ scale: 0.97 }}
                >
                  {t('Échanger avec moi', 'Get in touch', 'Hablemos', 'Fale comigo')}
                </motion.button>
                <PdfLink />
              </div>
            </motion.div>
            <motion.ul
              {...appear}
              className="role-list secondary"
              aria-label={t('Postes visés', 'Target roles', 'Puestos de interés', 'Cargos de interesse')}
            >
              {targetRoles.map((role) => (
                <li key={role} lang={lang === 'fr' ? 'en' : lang}>
                  {role}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="frame ruled flex flex-col gap-[40px] pt-[32px]">
        <div className="foot-top flex justify-between gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <p className="brand">{profile.name}</p>
            <Links />
          </div>
          <div className="foot-nav flex flex-col items-end gap-[8px]">
            {canonicalPath === '/' ? (
              <a href={localize('/cv')}>{t('CV en ligne', 'View Resume', 'Ver CV', 'Ver currículo')}</a>
            ) : (
              <button className="flex items-center gap-[8px] py-[4px]" onClick={printResume}>
                {t('Mon CV en PDF', 'Save Resume as PDF', 'Guardar CV en PDF', 'Salvar currículo em PDF')}
                <Icon name="arrow" />
              </button>
            )}
            <a href={localize('/privacy')}>{t('Confidentialité', 'Privacy', 'Privacidad', 'Privacidade')}</a>
          </div>
        </div>
        <div className="foot-bottom meta flex items-center justify-between gap-[8px]">
          <p>© 2026 {profile.name}</p>
          <Time />
        </div>
      </div>
    </footer>
  )
}
export function Home() {
  useEffect(() => {
    const section = location.hash.slice(1)
    if (section)
      document.fonts.ready.then(() =>
        document.getElementById(section)?.scrollIntoView({ behavior: 'instant' }),
      )
  }, [])
  return (
    <main className="home">
      <Hero />
      <SelectedWork />
      <Journey />
      <SkillsAndContact />
    </main>
  )
}

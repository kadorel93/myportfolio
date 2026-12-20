import { lang, t, localize } from './locale'
import { Tools } from './Tools'
import { useEffect, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { motion, useReducedMotion } from 'motion/react'
import { education, selectedExperience, afroRole, moovRole, profile, skills, tools } from './data'
import { flagship, pricingCase, sigmaCase } from './projects'
import './resume.css'

// Make the case link work when the PDF is opened outside the browser.
const caseURL = (href: string) =>
  new URL(
    localize(href) + '/',
    import.meta.env.SSR
      ? location.origin
      : document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? location.origin,
  ).href

type Role = {
  title: string
  company: string
  dates: string
  bullets?: string[]
  description?: string
}

const highlights = {
  fr: /(54 préfixes|3 j à 1 j|13 tickets Jira|révision des tarifs de virement|PI-SPI sur 3 marchés|spécifications fonctionnelles de SIGMA)/g,
  en: /(54 phone prefixes|3 days to 1 day|13 Jira tickets|review of bank transfer fees|PI-SPI fee simulator in 3 markets|functional specifications for SIGMA)/g,
  es: /(54 prefijos|3 días a 1 día|13 incidencias en Jira|revisión de las comisiones por transferencia|PI-SPI en 3 mercados|especificaciones funcionales de SIGMA)/g,
  pt: /(54 prefixos|3 dias para 1 dia|13 chamados no Jira|revisão das tarifas de transferência|PI-SPI em 3 mercados|especificações funcionais do SIGMA)/g,
}

function Highlight({ text }: { text: string }) {
  return text
    .split(highlights[lang])
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}

function RoleRow({ role }: { role: Role }) {
  return (
    <div className="resume-row">
      <div className="resume-role">
        <h3>
          {role.title}, {role.company}
          {role.description && <span className="resume-detail"> · {role.description}</span>}
        </h3>
        {role.dates && <p className="resume-meta">{role.dates}</p>}
      </div>
      {role.bullets?.length ? (
        <ul>
          {role.bullets.map((text) => (
            <li key={text}>
              <Highlight text={text} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

// The standalone CV and print layout share the same content.
function Paper() {
  return (
    <article className="resume-paper">
      <div className="resume-identity">
        <div className="resume-head">
          <h1 className="resume-name">{profile.name}</h1>
          <p className="resume-title">{profile.cvTitle}</p>
        </div>
        <div className="resume-contact resume-meta">
          <a href={'mailto:' + profile.email}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            {profile.linkedin.replace('https://www.', '')}
          </a>
          <span className="resume-mobility">{profile.mobility}</span>
        </div>
        <p className="resume-summary">{profile.summary}</p>
        <div className="resume-contact resume-meta resume-cases">
          <span>{t('Études de cas', 'Case studies', 'Casos prácticos', 'Estudos de caso')}</span>
          <a href={caseURL(flagship.href)}>
            {t(
              'Routage Mobile Money',
              'Mobile money routing',
              'Enrutamiento de dinero móvil',
              'Roteamento de dinheiro móvel',
            )}
          </a>
          <a href={caseURL(pricingCase.href)}>
            {t(
              'Tarifs de virement',
              'Transfer fees',
              'Comisiones por transferencia',
              'Tarifas de transferência',
            )}
          </a>
          <a href={caseURL(sigmaCase.href)}>SIGMA</a>
        </div>
      </div>

      <section>
        <h2>
          {t(
            'Expériences sélectionnées',
            'Selected experience',
            'Experiencia destacada',
            'Experiência em destaque',
          )}
        </h2>
        {selectedExperience.map((job) => (
          <RoleRow key={job.title} role={job} />
        ))}
        <p className="resume-earlier">
          <strong>
            {t(
              'Expérience commerciale',
              'Sales experience',
              'Experiencia comercial',
              'Experiência comercial',
            )}
          </strong> · {afroRole.company} (
          {afroRole.dates}) · {moovRole.company} ({moovRole.dates})
        </p>
      </section>

      <section className="resume-demo">
        <h2>
          {t(
            'Analyse des paiements · Projet personnel',
            'Payment analysis · Personal project',
            'Análisis de pagos · Proyecto personal',
            'Análise de pagamentos · Projeto pessoal',
          )}
        </h2>
        <p>
          <a href={caseURL('/tableau-de-bord')}>
            {t(
              'Tableau de bord interactif',
              'Interactive dashboard',
              'Panel interactivo',
              'Painel interativo',
            )}
          </a>
          {' · '}
          {t('Données fictives', 'Simulated data', 'Datos simulados', 'Dados simulados')}
        </p>
        <p>
          {t(
            'Je compare les taux de réussite par marché et par réseau pour déterminer quel incident traiter en priorité.',
            'I compare success rates across markets and networks to decide which incident to investigate first.',
            'Comparo las tasas de éxito por mercado y por red para decidir qué incidente investigar primero.',
            'Comparo as taxas de sucesso por mercado e por rede para decidir qual incidente investigar primeiro.',
          )}
        </p>
      </section>

      <section>
        <h2>
          {t(
            'Formation et perfectionnement',
            'Education and training',
            'Formación académica y profesional',
            'Formação acadêmica e profissional',
          )}
        </h2>
        {education.map((degree) => (
          <RoleRow key={degree.title} role={degree} />
        ))}
      </section>

      <section className="resume-skills">
        <h2>
          {t(
            'Compétences et langues',
            'Skills and languages',
            'Competencias e idiomas',
            'Competências e idiomas',
          )}
        </h2>
        <p className="resume-expertise">{skills[0].text}</p>
        <div className="resume-tools">
          <strong>{t('Outils', 'Tools', 'Herramientas', 'Ferramentas')}</strong>
          <Tools />
        </div>
        <p>
          <strong>{t('Langues', 'Languages', 'Idiomas', 'Idiomas')}</strong> — {skills.at(-1)?.text}
        </p>
      </section>

      <blockquote className="resume-signature">
        {t('« ', '“', '«', '“')}
        {profile.signature}
        {t(' »', '”', '»', '”')}
      </blockquote>
    </article>
  )
}

// Keep the print document outside transformed or sticky screen content.
export function PrintResume({ onDemand = false }: { onDemand?: boolean }) {
  const [printing, setPrinting] = useState(false)
  useEffect(() => {
    if (!onDemand) return
    // Mount the print sheet synchronously only for an explicit résumé request.
    const show = () => flushSync(() => setPrinting(true))
    const hide = () => setPrinting(false)
    window.addEventListener('resume:print', show)
    window.addEventListener('afterprint', hide)
    return () => {
      window.removeEventListener('resume:print', show)
      window.removeEventListener('afterprint', hide)
    }
  }, [onDemand])
  if (onDemand && !printing) return null
  return createPortal(
    <div id="resume-print">
      <Paper />
    </div>,
    document.body,
  )
}

export async function printResume() {
  await Promise.allSettled([
    document.fonts.ready,
    ...tools.map(([slug]) => {
      const logo = new Image()
      logo.src = '/tools/mono/' + slug + '.svg'
      return logo.decode()
    }),
  ])
  window.dispatchEvent(new Event('resume:print'))
  window.print()
}

export function ResumePage() {
  const reveal = {
    initial: useReducedMotion() ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { type: 'spring', bounce: 0, duration: 0.5 },
  } as const
  return (
    <main className="resume-page">
      <div className="resume-intro">
        <div className="resume-grid">
          <p className="resume-label">{t('CV', 'Resume', 'CV', 'Currículo')}</p>
          <div>
            <motion.p {...reveal} className="resume-description">
              {t(
                'Mon CV tient sur une page A4. Le PDF donne accès à trois études de cas et à mon tableau de bord interactif sur les paiements.',
                'My one-page resume links to three case studies and an interactive payment dashboard.',
                'Mi CV de una página incluye enlaces a tres casos prácticos y a mi panel interactivo de pagos.',
                'Meu currículo de uma página inclui links para três estudos de caso e para o meu painel interativo de pagamentos.',
              )}
            </motion.p>
            <motion.div {...reveal} className="resume-actions">
              <button type="button" onClick={printResume}>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path
                    d="M7 1v8M3.5 5.5 7 9l3.5-3.5M1.5 12.5h11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t(
                  'Enregistrer en PDF',
                  'Save as PDF',
                  'Guardar como PDF',
                  'Salvar como PDF',
                )}
              </button>
              <a href={profile.pdf} download>
                {t(
                  'Télécharger mon CV',
                  'Download Resume',
                  'Descargar mi CV',
                  'Baixar currículo',
                )}
              </a>
              <a href={localize('/')}>
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M20.25 12H10.5m0-6.75L3.75 12l6.75 6.75z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t(
                  'Retour au site',
                  'Back to portfolio',
                  'Volver al portafolio',
                  'Voltar ao portfólio',
                )}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="resume-sheet">
        <motion.div {...reveal} id="cv" className="resume-grid">
          <Paper />
        </motion.div>
      </div>
    </main>
  )
}

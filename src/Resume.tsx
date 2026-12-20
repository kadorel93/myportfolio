import { lang, t, localize, resultsLabel } from './locale'
import { Tools } from './Tools'
import { useEffect, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { motion, useReducedMotion } from 'motion/react'
import { education, selectedExperience, afroRole, moovRole, profile, skills, languageSkills, tools } from './data'
import { flagship, refundsCase, pricingCase, sigmaCase } from './projects'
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
  fr: /(54 préfixes sur 5 réseaux|3 jours à 1 jour|MTN, Moov et Celtiis|de nouveaux taux|PI-SPI sur 3 marchés|SIGMA)/g,
  en: /(54 phone prefixes across 5 networks|3 days to 1 day|MTN, Moov and Celtiis|new rates|PI-SPI fee simulator across 3 markets|SIGMA)/g,
  es: /(54 prefijos de 5 redes|3 días a 1 día|MTN, Moov y Celtiis|nuevas tarifas|PI-SPI en 3 mercados|SIGMA)/g,
  pt: /(54 prefixos de 5 redes|3 dias para 1 dia|MTN, a Moov e a Celtiis|novas taxas|PI-SPI em 3 mercados|SIGMA)/g,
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
        <p className="resume-summary"><Highlight text={profile.summary} /></p>
        <div className="resume-contact resume-meta resume-cases">
          <span>{resultsLabel}</span>
          <a href={caseURL(flagship.href)}>
            {t(
              'Routage Mobile Money',
              'Mobile money routing',
              'Enrutamiento de dinero móvil',
              'Roteamento de dinheiro móvel',
            )}
          </a>
          <a href={caseURL(refundsCase.href)}>
            {t('Remboursements', 'Refunds', 'Reembolsos', 'Reembolsos')}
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

      <section className="resume-portfolio">
        <h2>
          {t(
            'Pour les fonds d’investissement et les venture studios',
            'For investors and venture studios',
            'Para fondos de inversión y venture studios',
            'Para fundos de investimento e venture studios',
          )}
        </h2>
        <p className="resume-contribution">{profile.portfolio}</p>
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
          <RoleRow
            key={degree.title}
            role={{ ...degree, title: degree.shortTitle ?? degree.title }}
          />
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
          <strong>{languageSkills.title}</strong> · {languageSkills.text}
        </p>
      </section>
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
              {profile.description}
            </motion.p>
            <motion.div {...reveal} className="resume-actions">
              <button type="button" onClick={printResume}>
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

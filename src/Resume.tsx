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
  fr: /(400 conversations|1 h 25|54 préfixes sur 5 réseaux|3 jours en 2025 à 1 jour|110 des 122 comptes|3 marchés|SIGMA)/g,
  en: /(400 Intercom conversations|1 h 25 min|54 phone prefixes across 5 networks|3 days in 2025 to 1 day|110 of the 122 business accounts|3 markets|SIGMA)/g,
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
            {t('Routage Mobile Money', 'Mobile money routing')}
          </a>
          <a href={caseURL(refundsCase.href)}>
            {t('Remboursements', 'Refunds')}
          </a>
          <a href={caseURL(pricingCase.href)}>
            {t('Frais de virement', 'Transfer fees')}
          </a>
          <a href={caseURL(sigmaCase.href)}>SIGMA</a>
        </div>
      </div>

      <section>
        <h2>
          {t('Expérience', 'Experience')}
        </h2>
        {selectedExperience.map((job) => (
          <RoleRow key={job.title} role={job} />
        ))}
        <p className="resume-earlier">
          <strong>{t('Avant', 'Earlier')}</strong> · {afroRole.title}, {afroRole.company} · {moovRole.title},{' '}
          {moovRole.company}, {moovRole.dates}
        </p>
      </section>

      <section className="resume-demo">
        <h2>{t('Projet personnel', 'Personal project')}</h2>
        <p>
          <a href={caseURL('/tableau-de-bord')}>{t('Tableau de bord des paiements', 'Payments dashboard')}</a>
          {' · '}
          {t('Données fictives', 'Simulated data')}
        </p>
        <p>
          {t(
            'Je compare les taux de réussite par marché et par réseau pour choisir quel incident examiner en premier.',
            'I compare success rates by market and network to choose which incident to investigate first.',
          )}
        </p>
      </section>

      <section>
        <h2>
          {t('Formation', 'Education')}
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
          {t('Compétences et langues', 'Skills and languages')}
        </h2>
        <p className="resume-expertise">{skills[0].text}</p>
        <div className="resume-tools">
          <strong>{t('Outils', 'Tools')}</strong>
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
          <p className="resume-label" aria-hidden="true" />
          <div>
            <motion.p {...reveal} className="resume-description">
              {profile.description}
            </motion.p>
            <motion.div {...reveal} className="resume-actions">
              <a href={profile.pdf} download>
                {t('Télécharger mon CV (PDF)', 'Download resume (PDF)')}
              </a>
              <a href={localize('/')}>
                {t('Retour au portfolio', 'Back to portfolio')}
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

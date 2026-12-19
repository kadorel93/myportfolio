import { t, localize } from './locale'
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
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? location.origin,
  ).href

type Role = {
  title: string
  company: string
  dates: string
  bullets?: string[]
  description?: string
}

function Highlight({ text }: { text: string }) {
  return text
    .split(
      /(54 (?:préfixes|prefixes)|3 jours en 2025 à 1 jour|3 days in 2025 to 1 day|13 (?:tickets Jira|Jira issues)|révision des tarifs de virement|pricing review|spécifications fonctionnelles de SIGMA|functional specifications for SIGMA)/g,
    )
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
          <div>
            <h1 className="resume-name">{profile.name}</h1>
            <p>{profile.cvTitle}</p>
            <div className="resume-contact resume-meta">
              <a href={'mailto:' + profile.email}>{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                {profile.linkedin.replace('https://www.', '')}
              </a>
            </div>
            <p className="resume-mobility">{profile.mobility}</p>
          </div>
          <img src={profile.photo} className="resume-photo object-cover object-top" alt="" />
        </div>
        <p>{profile.summary}</p>
        <div className="resume-contact resume-meta resume-cases">
          <span>{t('Études de cas', 'Case studies')}</span>
          <a href={caseURL(flagship.href)}>{t('Routage Mobile Money', 'Mobile money routing')}</a>
          <a href={caseURL(pricingCase.href)}>{t('Tarifs de virement', 'Transfer fees')}</a>
          <a href={caseURL(sigmaCase.href)}>SIGMA</a>
        </div>
      </div>

      <section>
        <h2>{t('Expériences sélectionnées', 'Selected experience')}</h2>
        {selectedExperience.map((job) => (
          <RoleRow key={job.title} role={job} />
        ))}
        <p className="resume-earlier">
          <strong>{t('Expérience commerciale', 'Sales experience')}</strong> · {afroRole.company} (
          {afroRole.dates}) · {moovRole.company} ({moovRole.dates})
        </p>
      </section>

      <section className="resume-demo">
        <h2>{t('Analyse des paiements · Projet personnel', 'Payment analysis · Personal project')}</h2>
        <p>
          <a href={caseURL('/tableau-de-bord')}>
            {t('Tableau de bord interactif', 'Interactive dashboard')}
          </a>
          {' · '}
          {t('Données fictives', 'Simulated data')}
        </p>
        <p>
          {t(
            'Je compare les taux de réussite par marché et par réseau pour déterminer quel incident traiter en priorité.',
            'I compare success rates across markets and networks to decide which incident to investigate first.',
          )}
        </p>
      </section>

      <section>
        <h2>{t('Formation et perfectionnement', 'Education and training')}</h2>
        {education.map((degree) => (
          <RoleRow key={degree.title} role={degree} />
        ))}
      </section>

      <section className="resume-skills">
        <h2>{t('Compétences et langues', 'Skills and languages')}</h2>
        <p className="resume-expertise">{skills[0].text}</p>
        <div className="resume-tools">
          <strong>{t('Outils', 'Tools')}</strong>
          <Tools />
        </div>
        <p>
          <strong>{t('Langues', 'Languages')}</strong> — {skills.at(-1)?.text}
        </p>
      </section>

      <blockquote className="resume-signature">
        {t('« ', '“')}
        {profile.signature}
        {t(' »', '”')}
      </blockquote>
    </article>
  )
}

// Keep the print document outside transformed or sticky screen content.
export function PrintResume({ onDemand = false }: { onDemand?: boolean }) {
  const [printing, setPrinting] = useState(false)
  useEffect(() => {
    if (!onDemand) return
    // The browser takes its print snapshot immediately after beforeprint.
    const show = () => flushSync(() => setPrinting(true))
    const hide = () => setPrinting(false)
    window.addEventListener('beforeprint', show)
    window.addEventListener('afterprint', hide)
    return () => {
      window.removeEventListener('beforeprint', show)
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
  const image = document.querySelector<HTMLImageElement>('#resume-print img')
  await Promise.allSettled([
    image?.decode(),
    document.fonts.ready,
    ...tools.map(([slug]) => {
      const logo = new Image()
      logo.src = '/tools/mono/' + slug + '.svg'
      return logo.decode()
    }),
  ])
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
          <p className="resume-label">{t('CV', 'Résumé')}</p>
          <div>
            <motion.p {...reveal} className="resume-description">
              {t(
                'Mon CV tient sur une page A4. Le PDF donne accès à trois études de cas et à mon tableau de bord interactif sur les paiements.',
                'My one-page résumé links to three case studies and an interactive payment dashboard.',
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
                {t('Enregistrer en PDF', 'Save as PDF')}
              </button>
              <a href={profile.pdf} download>
                {t('Télécharger mon CV', 'Download my résumé')}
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
                {t('Retour au site', 'Back to portfolio')}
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

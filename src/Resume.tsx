import { t, localize } from './locale'
import { Tools } from './Tools'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'motion/react'
import { education, experience, interest, metrics, supportPeriod, profile, skills, tools } from './data'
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

function RoleRow({ role, current = false }: { role: Role; current?: boolean }) {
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
            <li key={text}>{text}</li>
          ))}
        </ul>
      ) : null}
      {current && (
        <div>
          <p className="resume-meta resume-period">{supportPeriod}</p>
          <div className="resume-metrics">
            {metrics.map(({ value, label }) => (
              <p key={label}>
                <strong>{value}</strong>{' '}
                {label.startsWith('CSAT') ? label : label.charAt(0).toLowerCase() + label.slice(1)}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// The scroll animation, standalone CV and print layout share the same content.
export function Paper({ preview = true }: { preview?: boolean }) {
  const Title = preview ? 'h2' : 'h1'
  return (
    <article
      className={preview ? 'resume-paper resume-preview' : 'resume-paper'}
      aria-hidden={preview || undefined}
      inert={preview}
    >
      <div className="resume-identity">
        <div className="resume-head">
          <div>
            <Title className="resume-name">{profile.name}</Title>
            <p>{profile.cvTitle}</p>
            <div className="resume-contact resume-meta">
              <a href={'mailto:' + profile.email}>{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                {profile.linkedin.replace('https://www.', '')}
              </a>
              <span className="resume-cases">
                {t('Cas', 'Cases')}
                <a href={caseURL(flagship.href)}>{t('Routage', 'Routing')}</a>
                <a href={caseURL(pricingCase.href)}>{t('Tarifs', 'Pricing')}</a>
                <a href={caseURL(sigmaCase.href)}>SIGMA</a>
              </span>
            </div>
            <p className="resume-mobility">{profile.mobility}</p>
          </div>
          <img src={profile.photo} className="resume-photo object-cover object-top" alt="" />
        </div>
        <p>{profile.summary}</p>
      </div>

      <section>
        <h2>{t('Expérience professionnelle', 'Work experience')}</h2>
        {experience.map((job, index) => (
          <RoleRow key={job.title} role={job} current={index === 0} />
        ))}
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
        <p>
          <strong>{t('Centre d’intérêt', 'Personal interest')}</strong> — {interest}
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
export function PrintResume() {
  return createPortal(
    <div id="resume-print">
      <Paper preview={false} />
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
                'Mon CV tient sur une page A4. Les liens du PDF ouvrent les études de cas sur le routage Mobile Money, les tarifs de virement et SIGMA.',
                'My one-page résumé includes links to case studies on mobile money routing, bank transfer pricing and SIGMA.',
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
          <Paper preview={false} />
        </motion.div>
      </div>
    </main>
  )
}

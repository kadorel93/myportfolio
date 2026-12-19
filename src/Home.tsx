import { t, localize, illustration } from './locale'
import { Tools } from './Tools'
import { featured, otherProjects, flagship, pricingCase, sigmaCase, productMetrics } from './projects'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  profile,
  experience,
  currentRole,
  sigmaRole,
  education,
  interest,
  skills,
  supportSummary,
  positioning,
  targetRoles,
} from './data'
import { AvailabilityDot, openContact } from './Nav'
import { DashboardPreview } from './DashboardPreview'
import { Paper, printResume } from './Resume'
import './home.css'

const appear = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { type: 'spring', bounce: 0, duration: 0.5 },
} as const

const clock = new Intl.DateTimeFormat(t('fr', 'en'), {
  hourCycle: 'h23',
  timeZone: 'Etc/GMT-1',
  hour: '2-digit',
  minute: '2-digit',
})
function Time() {
  const [time, setTime] = useState(() => clock.format())
  useEffect(() => {
    const tick = setInterval(() => setTime(clock.format()), 10000)
    return () => clearInterval(tick)
  }, [])
  return <span className="local-time">{time} UTC+1</span>
}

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
  return <span aria-hidden className="glyph" style={{ maskImage: 'url(/icons/' + name + '.svg)' }} />
}

function SaveButton({ label = t('Mon CV en PDF', 'Save my résumé as PDF') }: { label?: string }) {
  return (
    <motion.button type="button" className="pill" whileTap={{ scale: 0.97 }} onClick={printResume}>
      {label}
    </motion.button>
  )
}

function Hero() {
  const { scrollY } = useScroll()
  const parallax = useTransform(scrollY, [0, 1000], [0, 80])
  const reduced = useReducedMotion()
  return (
    <section className="hero relative overflow-clip">
      <motion.div className="portrait" style={{ y: reduced ? 0 : parallax }}>
        <img
          className="size-full object-cover object-top"
          fetchPriority="high"
          src={profile.photo}
          alt={profile.name}
        />
      </motion.div>
      <div className="hero-inner frame">
        <div className="hero-text flex flex-col items-start gap-[20px]">
          <motion.p {...appear} className="eyebrow">
            {profile.cvTitle}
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
          <motion.div {...appear} className="status flex items-center gap-[8px]">
            <AvailabilityDot />
            <span>
              {profile.availability}
              <span className="muted">
                {' '}
                · <Time />
              </span>
            </span>
          </motion.div>
          <motion.p {...appear} className="intro">
            {profile.intro}
          </motion.p>
          <motion.div {...appear}>
            <Links />
          </motion.div>
          <motion.div {...appear} className="hero-actions flex flex-wrap gap-[12px]">
            <a className="pill" href={localize(flagship.href)}>
              {t('Cas Mobile Money', 'Mobile money case')}
            </a>
            <SaveButton label={t('Mon CV en PDF', 'Save résumé as PDF')} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function useBreakpoint() {
  const width = (): keyof typeof sheetScales =>
    innerWidth < 810 ? 'phone' : innerWidth < 1200 ? 'tablet' : 'desktop'
  const [bp, set] = useState(width)
  useEffect(() => {
    const update = () => set(width())
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return bp
}

// The Framer stage holds the paper still, then zooms out in two phases.
const sheetScales = {
  phone: [0.4484, 0.424, 0.38],
  tablet: [0.9196, 0.6996, 0.44],
  desktop: [1.4144, 0.832, 0.52],
}

function Sheet() {
  const ref = useRef<HTMLElement>(null)
  const bp = useBreakpoint()
  const stops = bp === 'phone' ? [1 / 12, 0.5, 5 / 6] : [0.1, 0.5, 0.8]
  const { scrollYProgress: progress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const scale = useTransform(progress, stops, sheetScales[bp])
  const opacity = useTransform(progress, (value) =>
    Math.max(0, Math.min(1, (value - 0.5) / (stops[2] - 0.5))),
  )
  const marks = useTransform(opacity, [0, 1], [1.25, 1])
  const y = useTransform(opacity, [0, 1], [24, 0])
  const pointerEvents = useTransform(opacity, (v) => (v > 0.25 ? 'auto' : 'none'))
  const reduced = useReducedMotion()
  return (
    <section id="cv" ref={ref} className="sheet-track" aria-label={t('CV', 'Résumé')}>
      <div className="stage sticky top-0 flex flex-col items-center overflow-clip">
        <motion.div
          className="sheet-wrap shrink-0 origin-top"
          style={{ scale: reduced ? sheetScales[bp][2] : scale }}
        >
          <motion.div {...appear}>
            <Paper />
          </motion.div>
        </motion.div>
        <motion.div aria-hidden className="marks absolute" style={reduced ? {} : { scale: marks, opacity }}>
          <i />
          <i />
          <i />
          <i />
        </motion.div>
        <motion.div
          className="sheet-side absolute flex flex-col gap-[16px]"
          style={reduced ? {} : { opacity, y, pointerEvents }}
        >
          <p className="eyebrow">{t('CV', 'Résumé')}</p>
          <h2>{t('Mon parcours sur une page', 'My résumé on one page')}</h2>
          <p className="secondary">
            {t(
              'Retrouvez mes expériences, mes formations et mes compétences dans un CV au format A4.',
              'My experience, education and skills in a one-page A4 résumé.',
            )}
          </p>
          <div className="sheet-actions flex gap-[16px] items-center">
            <SaveButton label={t('Enregistrer en PDF', 'Save as PDF')} />
            <span className="meta shrink-0">{t('Format A4', 'A4 format')}</span>
          </div>
        </motion.div>
      </div>
      <div className="beats" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
    </section>
  )
}

type Project = (typeof otherProjects)[number]
function Outcome({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-[6px] gap-y-[4px]">
      <span className="font-semibold">{project.metric}</span>
      <span className="secondary">
        {project.image === 'fees'
          ? t('Écart signalé avant la campagne', 'Discrepancy flagged before launch')
          : project.image === 'receipt'
            ? t('de chaque validation', 'of each approval')
            : project.outcome}
      </span>
    </div>
  )
}

function Card({ project }: { project: (typeof featured)[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.035, 1])
  const reduced = useReducedMotion()
  return (
    <motion.a
      {...appear}
      href={localize(project.href)}
      className="card flex flex-col gap-[14px]"
      whileHover="zoom"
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
      <div className="project-caption">
        <p className="eyebrow">{project.topic}</p>
        <h3>{project.title}</h3>
        <Icon name="arrow" />
        <p className="secondary body-copy">{project.teaser}</p>
      </div>
    </motion.a>
  )
}

function Expertise() {
  return (
    <section id="expertise" className="block-section">
      <div className="frame index-grid ruled">
        <motion.p {...appear} className="eyebrow">
          Expertise
        </motion.p>
        <div className="flex flex-col gap-[28px]">
          <motion.h2 {...appear}>
            {t('Paiements et analyse fonctionnelle', 'Payments and functional analysis')}
          </motion.h2>
          <motion.div {...appear} className="flex flex-col gap-[16px]">
            <ul className="figures" aria-label={t('Repères clés chez Julaya', 'Key figures at Julaya')}>
              {productMetrics.map(({ value, label, href }) => (
                <li key={href}>
                  <a href={localize(href)}>
                    <strong>{value}</strong>
                    <span className="secondary">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="meta">
              {t(
                'Remboursements sur un même marché · 2025 puis janvier à septembre 2026.',
                'Refunds in one market · 2025 compared with January–September 2026.',
              )}
            </p>
          </motion.div>
          <div className="expertise-grid">
            {positioning.map(({ title, text }) => (
              <motion.div {...appear} key={title} className="ruled flex flex-col gap-[8px] pt-[20px]">
                <h3>{title}</h3>
                <p className="body-copy secondary">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SelectedWork() {
  return (
    <section id="work" className="block-section">
      <div className="frame index-grid ruled">
        <motion.p {...appear} className="eyebrow">
          {t('Réalisations', 'Selected work')}
        </motion.p>
        <div className="flex flex-col gap-[28px]">
          <motion.h2 {...appear}>{t('Paiements et microcrédit', 'Payments and microloans')}</motion.h2>
          <div className="projects grid grid-cols-2 gap-x-[24px] gap-y-[48px]">
            {featured.map((project) => (
              <Card key={project.href} project={project} />
            ))}
          </div>
          <p className="project-note meta">
            {t(
              'Interfaces reconstituées pour illustrer les cas, sans données client.',
              'The interface mockups illustrate each case without using customer data.',
            )}
          </p>
          <DashboardPreview />
          <div className="other-projects">
            <p className="eyebrow">{t('Autres réalisations', 'More projects')}</p>
            {otherProjects.map((project) => (
              <motion.a
                key={project.href}
                {...appear}
                className="more-row ruled"
                href={localize(project.href)}
              >
                <p className="meta">{project.year}</p>
                <h3>{project.title}</h3>
                <Outcome project={project} />
                <Icon name="arrow" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function IndexSection({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section
      id={label
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()}
      className="block-section"
    >
      <div className="frame">
        <div className="index-grid ruled section-title">
          <motion.p {...appear} className="eyebrow">
            {label}
          </motion.p>
          <motion.h2 {...appear}>{title}</motion.h2>
        </div>
        <div className="rows flex flex-col gap-[28px] pt-[12px]">{children}</div>
      </div>
    </section>
  )
}

type Role = (typeof experience)[number] | (typeof education)[number]
function Entry({ item }: { item: Role }) {
  return (
    <motion.div {...appear} className="entry row-grid">
      <div className="lead flex gap-[16px]">
        <span className="org-mark" data-logo={item.logo} aria-hidden="true">
          {item.logo ? (
            <img src={`/organisations/${item.logo}`} width="40" height="40" alt="" />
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
              src={`/organisations/${item.partnerLogo}`}
              width="18"
              height="18"
              alt=""
            />
          )}
        </span>
        <div className="meta flex flex-col gap-[4px] pt-[2px]">
          <p>{item.dates || item.company}</p>
          {'impact' in item && item.impact && <p className="accent">{item.impact}</p>}
        </div>
      </div>
      <div className="flex flex-col gap-[12px]">
        <div className="flex flex-col gap-[2px]">
          <h3>{item.title}</h3>
          {item.dates && <p className="body-copy secondary">{item.company}</p>}
        </div>
        {'bullets' in item
          ? item.bullets.length > 0 && (
              <ul>
                {item.bullets.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )
          : item.description && <p className="secondary">{item.description}</p>}
        {'additional' in item && item.additional && (
          <details className="more-experience">
            <summary>{t('Autres responsabilités', 'Other responsibilities')}</summary>
            <ul>
              {item.additional.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
        )}
        {item === sigmaRole && (
          <a className="role-case" href={localize(sigmaCase.href)}>
            {t('Voir le cas SIGMA', 'Explore the SIGMA case study')} <span aria-hidden="true">↗</span>
          </a>
        )}
        {item === currentRole && (
          <>
            <div className="flex flex-wrap gap-x-[24px] gap-y-[10px]">
              <a className="role-case" href={localize(flagship.href)}>
                {t('Routage Mobile Money', 'Mobile money routing')} <span aria-hidden="true">↗</span>
              </a>
              <a className="role-case" href={localize(pricingCase.href)}>
                {t('Tarifs de virement', 'Transfer fees')} <span aria-hidden="true">↗</span>
              </a>
              <a className="role-case" href={localize('/work/validation-recus#spec')}>
                {t('Spécification du reçu', 'Receipt specification')}
              </a>
            </div>
            <p className="support-record meta">{supportSummary}</p>
          </>
        )}
      </div>
    </motion.div>
  )
}

function Skills() {
  return (
    <IndexSection
      label={t('Compétences', 'Skills')}
      title={t('Compétences, outils et langues', 'Skills, tools and languages')}
    >
      <div className="ruled">
        {skills.map(({ title, text }, i) => (
          <motion.div
            key={title}
            id={!text ? t('outils', 'tools') : undefined}
            {...appear}
            className="skill row-grid"
          >
            <h3 className="flex items-center gap-[10px]">
              <Icon name={['bulb', 'tool', 'languages'][i]} />
              {title}
            </h3>
            {!text ? <Tools /> : <p className="body-copy">{text}</p>}
          </motion.div>
        ))}
      </div>
    </IndexSection>
  )
}

function Contact() {
  return (
    <section id="contact" className="block-section">
      <div className="frame index-grid ruled">
        <motion.p {...appear} className="eyebrow">
          Contact
        </motion.p>
        <div className="flex flex-col gap-[24px]">
          <motion.h2 {...appear}>
            {t('Parlons de vos enjeux de paiement.', 'Let’s talk about your payment challenges.')}
          </motion.h2>
          <motion.p {...appear} className="body-copy max-w-[670px]">
            {t(
              'Je cherche un poste en Product Operations dans une fintech. Je veux aider votre équipe à décider quels incidents traiter en priorité et à vérifier si les corrections facilitent les paiements.',
              'I’m looking for a Product Operations role in fintech. I want to help your team decide which payment issues to tackle first and check whether fixes work for customers.',
            )}{' '}
            {profile.mobility}
          </motion.p>
          <motion.div {...appear} className="ruled flex flex-col gap-[16px] pt-[20px]">
            <p id="roles" className="eyebrow">
              {t('Postes visés', 'Roles I’m interested in')}
            </p>
            <ul className="role-list" aria-labelledby="roles">
              {targetRoles.map((role, index) => (
                <li key={role} lang="en">
                  {index === 0 ? <strong>{role}</strong> : role}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div {...appear} className="contact-row ruled flex justify-between items-center pt-[20px]">
            <div className="contact-info flex flex-wrap items-center gap-x-[24px] gap-y-[8px]">
              <h3>
                <a href={'mailto:' + profile.email}>{profile.email}</a>
              </h3>
              <LinkedIn />
            </div>
            <div className="contact-actions flex flex-wrap gap-[12px]">
              <motion.button
                className="pill"
                type="button"
                onClick={openContact}
                whileTap={{ scale: 0.97 }}
              >
                {t('Échanger avec moi', 'Get in touch')}
              </motion.button>
              <a className="pill outline-pill" href={profile.pdf} download>
                {t('Télécharger mon CV', 'Download my résumé')}
              </a>
            </div>
          </motion.div>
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
            <button className="flex items-center gap-[8px] py-[4px]" onClick={printResume}>
              {t('Mon CV en PDF', 'Save my résumé as PDF')}
              <Icon name="arrow" />
            </button>
            <a href={localize('/privacy')}>{t('Confidentialité', 'Privacy')}</a>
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
      <Sheet />
      <Expertise />
      <SelectedWork />
      <IndexSection
        label={t('Expérience', 'Experience')}
        title={t('Parcours professionnel', 'Work experience')}
      >
        <div className="ruled">
          {experience.map((item) => (
            <Entry item={item} key={item.title} />
          ))}
        </div>
      </IndexSection>
      <IndexSection
        label={t('Formation', 'Education')}
        title={t('Études et perfectionnement', 'Education and training')}
      >
        <div className="ruled">
          {education.map((item) => (
            <Entry item={item} key={item.title} />
          ))}
        </div>
        <p className="eyebrow">{t('Centre d’intérêt', 'Personal interest')}</p>
        <motion.div {...appear} className="ruled row-grid py-[24px]">
          <h3>{t('Élevage cunicole', 'Rabbit farming')}</h3>
          <p className="body-copy">{interest}</p>
        </motion.div>
      </IndexSection>
      <Skills />
      <Contact />
    </main>
  )
}

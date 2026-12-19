import { t, localize, illustration, canonicalPath } from './locale'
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
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  profile,
  experience,
  currentRole,
  onboardingRole,
  sigmaRole,
  education,
  interest,
  skills,
  targetRoles,
} from './data'
import { AvailabilityDot, openContact } from './Nav'
import { DashboardPreview } from './DashboardPreview'
import { printResume } from './Resume'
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

function PdfLink({ hero = false }: { hero?: boolean }) {
  return (
    <motion.a
      id={hero ? 'cv' : undefined}
      className="pill outline-pill"
      href={profile.pdf}
      download
      whileTap={{ scale: 0.97 }}
    >
      {hero ? t('Télécharger le CV (PDF)', 'Download résumé (PDF)') : t('CV PDF', 'Résumé PDF')}
    </motion.a>
  )
}

const metrics = [
  { value: '54', label: t('préfixes cartographiés', 'prefixes mapped'), href: flagship.href },
  {
    value: t('3 j → 1 j', '3 d → 1 d'),
    label: t('délai médian', 'median refund time'),
    href: refundsCase.href,
  },
  {
    value: t('1 h 25', '1 h 25 min'),
    label: t('résolution moyenne', 'average resolution time'),
    title: t('Intercom · Du 1er janvier au 7 décembre 2026', 'Intercom · January 1 to December 7, 2026'),
  },
]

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
          <motion.p {...appear} className="status flex items-center gap-[8px]">
            <AvailabilityDot />
            {profile.availability}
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
          <motion.p {...appear} className="intro">
            {profile.intro}
          </motion.p>
          <motion.p {...appear} className="subtitle secondary body-copy">
            {profile.subtitle}
          </motion.p>
          <motion.div {...appear} className="hero-actions flex flex-wrap gap-[12px]">
            <a className="pill" href={localize('/#work')}>
              {t('Voir les études de cas', 'View case studies')}
            </a>
            <PdfLink hero />
          </motion.div>
          <motion.ul
            {...appear}
            className="figures ruled"
            aria-label={t('Indicateurs clés', 'Key metrics')}
          >
            {metrics.map(({ value, label, href, title }) => {
              const content = (
                <>
                  <strong>{value}</strong> <span>{label}</span>
                </>
              )
              return (
                <li key={label} title={title}>
                  {href ? <a href={localize(href)}>{content}</a> : content}
                </li>
              )
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}

type Project = typeof flagship

const highlights = [
  {
    project: flagship,
    title: t('Routage Mobile Money', 'Mobile money routing'),
    detail: t('Bénin & Togo', 'Benin & Togo'),
    summary: t(
      "J'ai cartographié 54 préfixes sur 5 réseaux pour isoler la cause racine des échecs et déclencher le correctif de routage sur 2 marchés.",
      'I mapped 54 phone prefixes across 5 networks, pinpointed the root cause of failed payments and prompted a routing fix in 2 markets.',
    ),
  },
  {
    project: refundsCase,
    title: t('Réduction des délais de remboursement', 'Reducing refund times'),
    summary: t(
      "J'ai structuré le suivi inter-opérateurs (MTN, Moov, Celtiis) et le rapprochement avec la Finance pour diviser le délai médian par trois.",
      'I standardized tracking across MTN, Moov and Celtiis and worked with Finance to reconcile refunds, cutting the median wait by two-thirds.',
    ),
  },
  {
    project: pricingCase,
    title: t('Tarification & Spécifications', 'Pricing & specifications'),
    summary: t(
      "J'ai piloté la révision tarifaire des virements sortants (benchmark, avenant, régularisation) et livré les specs fonctionnelles de SIGMA jusqu'à la mise en prod.",
      'I led the review of outgoing transfer fees, from benchmarking to the contract amendment and fee adjustments. I also wrote SIGMA’s functional specifications and supported the rollout.',
    ),
  },
]

function Card({ project, title, summary, detail }: (typeof highlights)[number]) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.035, 1])
  const reduced = useReducedMotion()
  const combined = project === pricingCase
  const cover = (item: Project) => (
    <motion.img
      className="cover-img size-full object-cover"
      alt={item.alt}
      style={{ scale: reduced ? 1 : scale }}
      src={illustration(item.image)}
    />
  )
  return (
    <motion.article {...appear} className="card relative flex flex-col gap-[16px]" whileHover="zoom">
      <div className="cover relative overflow-hidden aspect-[4/3]" ref={ref}>
        <motion.div
          className="size-full"
          variants={{ zoom: { scale: reduced ? 1 : 1.025 } }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0 }}
        >
          {cover(project)}
          {combined && <div className="sigma-cover absolute inset-0">{cover(sigmaCase)}</div>}
        </motion.div>
      </div>
      <div className="project-caption">
        <h3>
          {combined ? (
            <>
              {title}{' '}
              <span className="case-links">
                (
                <a
                  className="case-main"
                  aria-label={t('Tarification des virements', 'Transfer pricing')}
                  href={localize(pricingCase.href)}
                >
                  {t('Virements', 'Transfers')}
                </a>{' '}
                /{' '}
                <a
                  className="case-sigma"
                  aria-label={t('Spécifications de SIGMA', 'SIGMA specifications')}
                  href={localize(sigmaCase.href)}
                >
                  SIGMA
                </a>
                )
              </span>
            </>
          ) : (
            <a className="case-main" href={localize(project.href)}>
              {title}
              {detail && (
                <>
                  {' '}
                  <span>({detail})</span>
                </>
              )}
            </a>
          )}
        </h3>
        <Icon name="arrow" />
        <p className="body-copy secondary">{summary}</p>
      </div>
    </motion.article>
  )
}

function SelectedWork() {
  return (
    <section id="work" className="block-section">
      <div className="frame ruled">
        <motion.h2 {...appear} className="section-title" id="expertise">
          {t('Études de cas', 'Case studies')}
        </motion.h2>
        <div className="projects grid">
          {highlights.map((item) => (
            <Card key={item.project.href} {...item} />
          ))}
        </div>
        <div className="other-projects">
          <motion.h3 {...appear}>
            {t('Autres réalisations & Prototype', 'More projects & prototype')}
          </motion.h3>
          <div className="other-grid grid">
            {[
              [
                simulator.href,
                t('Simulateur PI-SPI', 'PI-SPI fee simulator'),
                t('Tests fonctionnels', 'Functional testing'),
              ],
              [
                receipt.href + '#spec',
                t('Spécification du reçu', 'Receipt specification'),
                t('Validation des paiements', 'Payment approvals'),
              ],
              [
                '/tableau-de-bord',
                t('Tableau de bord interactif', 'Interactive dashboard'),
                t('Données fictives', 'Simulated data'),
              ],
            ].map(([href, label, description]) => (
              <motion.a
                key={href}
                {...appear}
                className={'more-row ruled' + (href === '/tableau-de-bord' ? ' dashboard-link' : '')}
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
          )}
        </motion.p>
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
      <p className="meta">{dates}</p>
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
      <div className="entry-body">{children}</div>
    </motion.li>
  )
}

function Journey() {
  return (
    <section id="experience" className="block-section">
      <div className="frame ruled">
        <motion.h2 {...appear} className="section-title">
          {t('Parcours', 'Experience')}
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
                    )}
                    <a
                      href={localize(aliases.href)}
                      aria-label={t('PI-SPI · Gestion des alias', 'PI-SPI · Managing aliases')}
                    >
                      PI-SPI
                    </a>
                  </p>
                  <a className="role-case" href={localize('/#work')}>
                    {t(
                      'Voir les 3 études de cas ci-dessus pour le détail des projets livrés.',
                      'See the 3 case studies above for details of the projects I delivered.',
                    )}
                  </a>
                </Entry>
              )
            if (item === onboardingRole)
              return (
                <Entry
                  key={item.title}
                  item={item}
                  dates={t('Févr. 2023 – oct. 2025', 'Feb 2023 – Oct 2025')}
                >
                  <h3>
                    {item.company} — {t('SDR & Onboarder', 'SDR & Onboarding')}
                  </h3>
                  <p className="secondary body-copy">
                    <a href={localize(migration.href)}>{t('Migration du support', 'Support migration')}</a>
                    {' · '}
                    <a href={localize(callCosts.href)}>{t('Coûts d’appels', 'Call costs')}</a>
                  </p>
                </Entry>
              )
            if (item === sigmaRole)
              return (
                <Entry key={item.title} item={item}>
                  <h3>ADS — {item.title}</h3>
                  <p className="secondary body-copy">
                    {t('SIGMA · Suivi des microcrédits', 'SIGMA · Microloan tracking')}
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
        <div className="education ruled" id={t('formation', 'education')}>
          <motion.h3 {...appear}>{t('Formation', 'Education')}</motion.h3>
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
      </div>
    </section>
  )
}

function SkillsAndContact() {
  return (
    <section id={t('competences', 'skills')} className="block-section closing">
      <div className="frame ruled">
        <div className="skills-grid grid">
          {skills.map(({ title, text }, i) => (
            <motion.div
              key={title}
              id={!text ? t('outils', 'tools') : undefined}
              {...appear}
              className="skill"
            >
              <h2 className="flex items-center gap-[10px]">
                <Icon name={['bulb', 'tool', 'languages'][i]} />
                {title}
              </h2>
              {!text ? (
                <Tools />
              ) : (
                <ul className="body-copy secondary">
                  {(i === 0
                    ? [
                        t('Analyse des paiements et des incidents', 'Payment and incident analysis'),
                        t('Suivi des indicateurs et tarification', 'Performance metrics and pricing'),
                        t('Spécifications et tests fonctionnels', 'Functional specifications and testing'),
                        t('Cartographie BPMN', 'BPMN process mapping'),
                      ]
                    : text.split(' · ')
                  ).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
        <div className="ruled index-grid" id="contact">
          <motion.p {...appear} className="eyebrow">
            Contact
          </motion.p>
          <div className="flex flex-col gap-[24px]">
            <motion.h2 {...appear}>
              {t('Parlons de vos enjeux de paiement.', 'Let’s talk about your payment challenges.')}
            </motion.h2>
            <motion.div {...appear} className="flex flex-col gap-[10px]">
              <p id="roles" className="eyebrow">
                {t('Postes visés', 'Target roles')}
              </p>
              <ul className="role-list" aria-labelledby="roles">
                {targetRoles.map((role, index) => (
                  <li key={role} lang="en">
                    {index === 0 ? <strong>{role}</strong> : role}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...appear} className="contact-row flex justify-between items-center">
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
                <PdfLink />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  if (canonicalPath === '/')
    return (
      <footer className="site-foot home-footer">
        <div className="frame ruled">
          <div className="foot-nav flex flex-wrap items-center gap-x-[24px] gap-y-[8px]">
            <a href={localize('/cv')}>{t('CV en ligne', 'View résumé')}</a>
            <a href={localize('/privacy')}>{t('Confidentialité', 'Privacy')}</a>
            <Time />
          </div>
          <p className="meta">{interest}</p>
        </div>
      </footer>
    )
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
      <SelectedWork />
      <Journey />
      <SkillsAndContact />
    </main>
  )
}

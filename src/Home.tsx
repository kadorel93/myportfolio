import { t, localize, illustration, resultsLabel } from './locale'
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
  moovRole,
  education,
  skills,
} from './data'
import { AvailabilityDot } from './Nav'
import { DashboardPreview } from './DashboardPreview'
import { CotonouCaption } from './Cotonou'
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
      )}
    >
      <img src="/tools/linkedin.svg" width="17" height="17" alt="" /> LinkedIn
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
      {t('Télécharger mon CV (PDF)', 'Download resume (PDF)')}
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
              {t('M’écrire', 'Email me')}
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
    title: flagship.title,
    summary: t(
      'J’ai cartographié 54 préfixes sur 5 réseaux. L’équipe technique s’en est servie pour corriger le routage au Bénin et au Togo.',
      'I mapped 54 phone prefixes across 5 networks. Engineering used the map to fix routing in Benin and Togo.',
    ),
  },
  {
    project: refundsCase,
    title: refundsCase.title,
    summary: t(
      'Au Bénin, le délai médian de remboursement est passé de 3 jours en 2025 à 1 jour entre janvier et septembre 2026.',
      'The median refund time in Benin fell from 3 days in 2025 to 1 day between January and September 2026.',
    ),
  },
  {
    project: pricingCase,
    title: pricingCase.title,
    summary: t(
      'J’ai comparé le coût d’un virement bancaire et d’un paiement Mobile Money, proposé de nouveaux taux dans un avenant, puis régularisé les frais facturés après sa date d’effet.',
      'I compared what businesses paid for bank transfers and mobile money, proposed new rates in a contract amendment, then corrected fees charged after its effective date.',
    ),
  },
  {
    project: sigmaCase,
    title: sigmaCase.title,
    summary: t(
      'J’ai rédigé les spécifications fonctionnelles et les cas de test de SIGMA, la plateforme du Fonds national de la microfinance du Bénin pour suivre les microcrédits.',
      'I wrote the functional specifications and test cases for SIGMA, the platform Benin’s National Microfinance Fund uses to track microloans.',
    ),
  },
]

function Card({ project, title, summary }: (typeof highlights)[number]) {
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
      <h3>{title}</h3>
      <p>{summary}</p>
    </motion.a>
  )
}

function SelectedWork() {
  return (
    <section id="work" className="block-section">
      <div className="frame ruled work-layout">
        <motion.h2 {...appear} className="section-title" id="expertise">
          {resultsLabel}
        </motion.h2>
        <div className="work-content">
          <div className="projects grid">
            {highlights.map((item) => (
              <Card key={item.project.href} {...item} />
            ))}
          </div>
          <div className="other-projects">
            <motion.h3 {...appear}>{t('Autres projets', 'Other projects')}</motion.h3>
            <div className="other-grid grid">
              {[
                [
                  simulator.href,
                  t('Simulateur PI-SPI', 'PI-SPI fee simulator'),
                  t('Testé sur 3 marchés avant le lancement', 'Tested in 3 markets before launch'),
                ],
                [
                  receipt.href + '#spec',
                  t('Spécification du reçu de paiement', 'Payment receipt specification'),
                  t('Une heure par validation', 'One timestamp per approval'),
                ],
                [
                  '/tableau-de-bord',
                  t('Tableau de bord des paiements', 'Payments dashboard'),
                  t('Données fictives', 'Simulated data'),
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

                </motion.a>
              ))}
            </div>
          </div>
          <motion.p {...appear} className="project-note meta">
            {t(
              'Chiffres à jour en décembre 2026. Chaque projet précise sa période de mesure.',
              'Figures as of December 2026. Each project gives its own measurement period.',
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
          {dates && <p>{dates}</p>}
          {item === currentRole && (
            <p
              className="accent role-result"
              title={t(
                'Intercom · Du 1er janvier au 7 décembre 2026',
                'Intercom · January 1 to December 7, 2026',
              )}
            >
              {t(
                '400 conversations clôturées en 2026, en 1 h 25 en moyenne',
                '400 conversations closed in 2026, 1 h 25 min on average',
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
          {t('Parcours', 'Experience')}
        </motion.h2>
        <ol className="timeline">
          {experience.map((item) => {
            if (item === currentRole)
              return (
                <Entry key={item.title} item={item}>
                  <h3>
                    {item.title}, {item.company}
                  </h3>
                  <p className="secondary body-copy">
                    {t(
                      'Je gère seul le support B2B du Bénin et du Togo. Je suis l’interlocuteur support des opérateurs Mobile Money et de la Finance, et le référent technique ',
                      'I run B2B support for Benin and Togo on my own. I am the support contact for mobile money operators and Finance, and the technical contact for ',
                    )}
                    <a href={localize(aliases.href)}>PI-SPI</a>
                    {t(
                      ', le système de paiement instantané de la BCEAO.',
                      ', the instant payment system of the Central Bank of West African States (BCEAO).',
                    )}
                  </p>
                </Entry>
              )
            if (item === onboardingRole)
              return (
                <Entry key={item.title} item={item}>
                  <h3>
                    {item.title}, {item.company}
                  </h3>
                  <p className="secondary body-copy">
                    {t(
                      'J’ai fait l’onboarding de 110 des 122 comptes entreprises ouverts au Bénin et au Togo depuis janvier 2024, et préparé le passage de HubSpot à Intercom.',
                      'I onboarded 110 of the 122 business accounts opened in Benin and Togo since January 2024 and prepared the move from HubSpot to Intercom.',
                    )}
                  </p>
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
                  <h3>
                    {item.title}, {item.company}
                  </h3>
                  <p className="secondary body-copy">
                    <a href={localize(sigmaCase.href)}>
                      {t('SIGMA, suivi des microcrédits', 'SIGMA, microloan tracking')}
                    </a>
                  </p>
                </Entry>
              )
            if (item === moovRole)
              return (
                <Entry key={item.title} item={item}>
                  <h3>
                    {item.title}, {item.company}
                  </h3>
                  <p className="secondary body-copy">
                    {t(
                      'Vente et dépannage de modems, clés internet et téléphones en agence.',
                      'I sold and repaired modems, internet keys and phones in a retail branch.',
                    )}
                  </p>
                </Entry>
              )
            return (
              <Entry key={item.title} item={item}>
                <h3>
                  {item.title}, {item.company}
                </h3>
              </Entry>
            )
          })}
        </ol>
      </div>
      <div className="frame education ruled" id={t('formation', 'education', 'formacion', 'formacao')}>
        <motion.h2 {...appear} className="section-title">
          {t('Formation', 'Education')}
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
            {t('Travailler ensemble à distance', 'Working together remotely')}
          </motion.h2>
          <div className="flex flex-col gap-[24px]">
            <motion.p {...appear} className="body-copy remote-work">
              {t(
                'Je décris chaque problème dans Jira avec son contexte, le résultat attendu et les cas de test. Un collègue dans un autre fuseau horaire peut s’y mettre sans attendre une réunion.',
                'I write each issue in Jira with its context, the expected result and the test cases. A teammate in another time zone can start without waiting for a meeting.',
              )}{' '}
              <a href={localize(receipt.href + '#spec')}>
                {t('Voir une spécification de reçu', 'See a receipt specification')}
              </a>
            </motion.p>
            <motion.div {...appear} className="contact-row flex justify-between items-center">
              <div className="contact-info">
                <Links />
                <p className="meta">{profile.mobility}, UTC+1</p>
              </div>
              <div className="contact-actions flex flex-wrap gap-[12px]">
                <motion.a
                  className="pill"
                  href={'mailto:' + profile.email}
                  whileTap={{ scale: 0.97 }}
                >
                  {t('M’écrire', 'Email me')}
                </motion.a>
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
  return (
    <footer className="site-foot">
      <div className="frame ruled flex flex-col gap-[40px] pt-[32px]">
        <div className="foot-top flex justify-between gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <p className="brand">{profile.name}</p>
            <Links />
          </div>
          <div className="foot-nav flex flex-col items-end gap-[8px]">
            <a href={localize('/cv')}>{t('CV', 'Resume')}</a>
            <a href={localize('/privacy')}>{t('Confidentialité', 'Privacy')}</a>
          </div>
        </div>
        <div className="foot-bottom meta flex items-center justify-between gap-[8px]">
          <p>© 2026 {profile.name}</p>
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

import { motion, useReducedMotion } from 'motion/react'
import { experience, profile, work } from './data'
import { illustration, localize, t } from './locale'
import './Details.css'

export const detailPaths = [...work.map((item) => item.href), '/privacy']

export const notes = [
  {
    role: experience[0].title,
    problem: t(
      'Un paiement Mobile Money peut échouer si le numéro du destinataire est associé au mauvais réseau.',
      'A mobile money payment can fail if the recipient’s number is matched to the wrong network.',
    ),
    alt: t(
      '54 préfixes téléphoniques répartis entre cinq réseaux Mobile Money.',
      '54 phone prefixes mapped to five mobile money networks.',
    ),
    analysis: t(
      'En cas d’échec, je vérifie si le préfixe du numéro correspond au réseau choisi pour le paiement.',
      'When a payment fails, I check whether the number’s prefix matches the network selected for the transaction.',
    ),
    contribution: t(
      'J’ai classé 54 préfixes téléphoniques par réseau. Ce relevé permet de repérer les numéros associés au mauvais opérateur.',
      'I mapped 54 phone prefixes to their networks. The list helps identify numbers assigned to the wrong provider.',
    ),
    deliverable: t(
      'L’équipe technique a déployé les mises à jour du routage sur deux marchés. Mon relevé couvre cinq réseaux Mobile Money.',
      'Engineering deployed routing updates in two markets. My mapping covers five mobile money networks.',
    ),
    indicators: [
      t('Taux d’échec lié au routage', 'Percentage of payments that fail due to routing errors'),
      t('Volume de réclamations associées', 'Number of complaints related to routing errors'),
      t('Taux de réussite des transactions', 'Transaction success rate'),
    ],
  },
  {
    role: experience[0].title,
    problem: t(
      'Les entreprises qui utilisent PI-SPI doivent pouvoir créer ou supprimer un alias sans dépendre du support à chaque étape.',
      'Businesses using PI-SPI need to create or delete an alias without relying on support at every step.',
    ),
    alt: t(
      'Les deux tutoriels PI-SPI, l’un pour créer un alias, l’autre pour le supprimer.',
      'Two PI-SPI tutorials, one for creating an alias and one for deleting it.',
    ),
    analysis: t(
      'Une personne qui veut supprimer un alias doit pouvoir accéder directement à cette procédure, sans parcourir les étapes de création.',
      'Someone who wants to delete an alias should be able to find those instructions without reading through the setup steps.',
    ),
    contribution: t(
      'Julaya m’a désigné pour la représenter sur le volet technique de PI-SPI. Je traite les réclamations dans PI-RECLAM et j’accompagne les entreprises dans la gestion de leurs alias.',
      'Julaya appointed me as a technical representative for PI-SPI. I handle complaints in PI-RECLAM and help businesses manage payment aliases.',
    ),
    deliverable: t(
      'J’ai créé deux tutoriels, l’un pour ajouter un alias et l’autre pour le supprimer.',
      'I created two tutorials, one for adding an alias and one for deleting it.',
    ),
    indicators: [
      t(
        'Taux de réussite sans recours au support, par opération',
        'Completion rate without help from support for each task',
      ),
      t('Taux d’abandon à chaque étape', 'Drop-off rate at each step'),
    ],
  },
  {
    role: experience[0].title,
    problem: t(
      'Lors d’un changement de tarif, les frais de virement doivent correspondre au taux convenu dès la date d’effet de l’avenant.',
      'When transfer fees change, customers should be charged the agreed rate starting on the effective date of the contract amendment.',
    ),
    alt: t(
      'Comparaison des frais de virement sortant et des frais Mobile Money.',
      'Fee comparison for outgoing transfers and mobile money payments.',
    ),
    analysis: t(
      'J’ai comparé les frais des virements sortants à ceux du Mobile Money pour proposer de nouveaux taux aux entreprises.',
      'I compared outgoing transfer fees with mobile money fees to propose new rates for business customers.',
    ),
    contribution: t(
      'J’ai lancé la révision des tarifs des virements sortants et proposé de nouveaux taux par avenant.',
      'I initiated a review of outgoing transfer fees and proposed new rates in a contract amendment.',
    ),
    deliverable: t(
      'J’ai régularisé les frais de virement à compter de la date d’effet de l’avenant.',
      'I adjusted the transfer fees retroactively to the effective date of the amendment.',
    ),
    indicators: [
      t(
        'Part des virements facturés au taux convenu dès la date d’effet',
        'Share of transfers billed at the agreed rate from the effective date',
      ),
      t('Délai de correction des écarts de facturation', 'Time to correct billing discrepancies'),
    ],
  },
  {
    role: experience[1].title,
    problem: t(
      'Avant le passage de HubSpot à Intercom, il fallait déterminer comment reprendre le suivi des demandes des clients.',
      'Before moving from HubSpot to Intercom, the team needed to decide how to keep track of customer requests.',
    ),
    alt: t(
      'Préparation du passage de HubSpot à Intercom pour le support client.',
      'Preparing to move customer support from HubSpot to Intercom.',
    ),
    analysis: t(
      'Une entreprise peut avoir ouvert son compte sans avoir effectué son premier paiement. Le suivi des demandes doit permettre de repérer ce qui bloque cette étape.',
      'A business can open an account and still struggle to make its first payment. Support requests can help pinpoint what’s getting in the way.',
    ),
    contribution: t(
      'J’ai étudié le traitement des demandes de support pour identifier les étapes à conserver ou à simplifier. J’ai aussi étendu le suivi de l’activation des comptes à un second marché.',
      'I reviewed how the team handled requests to identify steps to keep or simplify. I also expanded account activation tracking to a second market.',
    ),
    deliverable: t(
      'Une cartographie des processus de support pour préparer la migration vers Intercom.',
      'A map of support workflows to guide the planned move to Intercom.',
    ),
    indicators: [
      t(
        'Délai entre l’ouverture du compte et le premier paiement réussi',
        'Time from account opening to the first successful payment',
      ),
      t(
        'Nombre de demandes de support par étape d’activation',
        'Number of support requests at each activation step',
      ),
    ],
  },
  {
    role: experience[1].title,
    problem: t(
      'Comment comparer les coûts des appels du support quand plusieurs équipes recueillent les données ?',
      'How can we compare support call costs when several teams collect the data?',
    ),
    alt: t(
      'Suivi des coûts des appels du support sur les quatre trimestres.',
      'Support call costs tracked across four quarters.',
    ),
    analysis: t(
      'Une hausse des coûts peut refléter un plus grand nombre de demandes ou des appels répétés pour résoudre le même problème.',
      'Higher costs could reflect more requests or repeated calls to resolve the same issue.',
    ),
    contribution: t(
      'J’ai harmonisé la façon dont les équipes recueillent les données et présentent leurs coûts d’appels.',
      'I standardized how teams collected and reported data for the support call cost analysis.',
    ),
    deliverable: t(
      'Une synthèse trimestrielle qui permet de comparer les coûts d’appels entre marchés.',
      'A quarterly breakdown of support call costs that teams can compare across markets.',
    ),
    indicators: [
      t('Coût moyen des appels par demande résolue', 'Average call cost per resolved request'),
      t('Part des demandes nécessitant un rappel', 'Share of requests that require a callback'),
    ],
  },
]

const policies = [
  {
    heading: 'Messages',
    text: t(
      'Le formulaire de contact ouvre votre application de messagerie avec un brouillon prérempli. Le site ne conserve pas les informations saisies. Je reçois votre message et vos coordonnées uniquement si vous envoyez le courriel depuis votre messagerie.',
      'The contact form opens a draft in your email app. This site doesn’t store the information you enter. I only receive your message and contact details if you send the email.',
    ),
  },
  {
    heading: t('Préférence d’affichage', 'Display preferences'),
    text: t(
      'Si vous choisissez le thème clair ou sombre, le site mémorise ce choix dans le stockage local de votre navigateur. Vous pouvez le modifier à tout moment ou l’effacer en supprimant les données de ce site dans votre navigateur.',
      'If you choose a light or dark theme, this site saves your preference in your browser’s local storage. You can change your preference at any time or remove it by clearing the site’s data in your browser.',
    ),
  },
  {
    heading: t('Mesure d’audience', 'Analytics'),
    text: t(
      'ChatGPT Sites héberge ce portfolio et comptabilise automatiquement les visiteurs uniques et les pages vues. Je peux consulter ces statistiques dans mon tableau de bord. Je n’ai ajouté aucun traceur publicitaire.',
      'ChatGPT Sites hosts this portfolio and automatically counts unique visitors and page views. I can see these statistics in my dashboard. I have not added any advertising trackers.',
    ),
  },
]

function useReveal() {
  const reduced = useReducedMotion()
  return {
    initial: reduced ? (false as const) : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    transition: { type: 'spring' as const, duration: 0.5, bounce: 0 },
    viewport: { once: true },
  }
}

function Arrow({ back = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path
        d={
          back
            ? 'M20.25 12H10.5M10.5 5.25L3.75 12l6.75 6.75Z'
            : 'M3.75 12h9.75m0-6.75L20.25 12l-6.75 6.75Z'
        }
      />
    </svg>
  )
}

function CaseNote({ index }: { index: number }) {
  const item = work[index]
  const note = notes[index]
  const moreLabel = t('Autres réalisations', 'More projects')
  const reveal = useReveal()
  return (
    <>
      <aside className="details-meta">
        <p className="details-label">{t('Étude de cas', 'Case study')}</p>
        <p>{note.role}</p>
        <p>{item.company}</p>
        <p>{item.year}</p>
      </aside>
      <article className="details-article">
        <motion.h1 {...reveal}>{item.title}</motion.h1>
        <motion.div {...reveal} className="details-text details-lead">
          <h2 className="details-label">{t('Le problème', 'The problem')}</h2>
          <p>{note.problem}</p>
        </motion.div>
        <motion.div {...reveal} className="details-outcome">
          <p className="details-metric">{item.metric}</p>
          <p className="details-small">{item.outcome}</p>
        </motion.div>
        <motion.div {...reveal} className="details-image">
          <img alt={note.alt} width={1600} height={1200} src={illustration(index)} />
        </motion.div>
        <motion.div {...reveal} className="details-text">
          <h2>{t('Analyse', 'Analysis')}</h2>
          <p>{note.analysis}</p>
        </motion.div>
        <motion.div {...reveal} className="details-text">
          <h2>{t('Ma contribution', 'My contribution')}</h2>
          <p>{note.contribution}</p>
        </motion.div>
        <motion.div {...reveal} className="details-text">
          <h2>{t('Livrable', 'What I delivered')}</h2>
          <p>{note.deliverable}</p>
        </motion.div>
        <motion.div {...reveal} className="details-text">
          <h2>{t('Ce que je mesurerais', 'What I’d measure')}</h2>
          <ul>
            {note.indicators.map((indicator) => (
              <li key={indicator}>{indicator}</li>
            ))}
          </ul>
        </motion.div>
        <motion.p {...reveal} className="details-label">
          {moreLabel}
        </motion.p>
        <motion.nav {...reveal} aria-label={moreLabel} className="details-more">
          {work
            .filter((entry) => entry !== item)
            .slice(0, 3)
            .map((entry) => (
              <a key={entry.href} href={localize(entry.href)}>
                <span className="details-meta">{entry.year}</span>
                <h3>{entry.title}</h3>
                <Arrow />
              </a>
            ))}
        </motion.nav>
        <motion.a {...reveal} href={localize('/#work')} className="details-back">
          <Arrow back /> {t('Toutes les réalisations', 'All projects')}
        </motion.a>
      </article>
    </>
  )
}

function Privacy() {
  const reveal = useReveal()
  return (
    <>
      <p className="details-label">{t('Informations', 'Information')}</p>
      <article className="details-article">
        <motion.h1 {...reveal}>{t('Confidentialité', 'Privacy')}</motion.h1>
        <motion.p {...reveal} className="details-notice details-small">
          {t(
            'Pour toute question sur vos données, vous pouvez m’écrire à',
            'If you have questions about your data, email me at',
          )}{' '}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </motion.p>
        <motion.div {...reveal} className="details-policy">
          {policies.map(({ heading, text }) => (
            <div key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </div>
          ))}
        </motion.div>
      </article>
    </>
  )
}

export default function Details({ path }: { path: string }) {
  const index = work.findIndex((item) => item.href === path)
  return (
    <main className="details-page" data-privacy={index < 0 || undefined}>
      <div className="details-grid">
        {index < 0 ? <Privacy /> : <CaseNote key={path} index={index} />}
      </div>
    </main>
  )
}

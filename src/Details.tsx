import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { profile } from './data'
import { PricingLab, SigmaChecks } from './PricingAndSigma'
import { ReceiptTicket, RoutingDecision, RoutingLab, SupportMap } from './CaseEvidence'
import { work, flagship, pricingCase, sigmaCase } from './projects'
import { illustration, localize, t } from './locale'
import './Details.css'

export const detailPaths = [...work.map((item) => item.href), '/privacy']

const policies = [
  {
    heading: t('Messages', 'Messages', 'Mensajes', 'Mensagens'),
    text: t(
      'Le formulaire de contact ouvre votre application de messagerie avec un brouillon prérempli. Le site ne conserve pas les informations saisies. Je reçois votre message et vos coordonnées uniquement si vous envoyez le courriel depuis votre messagerie.',
      'The contact form opens a draft in your email app. This site doesn’t store the information you enter. I only receive your message and contact details if you send the email.',
      'El formulario de contacto abre en tu aplicación de correo un borrador con los datos que has introducido. Este sitio no guarda esos datos. Solo recibo tu mensaje y tus datos de contacto si envías el correo.',
      'O formulário de contato abre um rascunho já preenchido no seu aplicativo de e-mail. O site não armazena os dados que você informa. Só recebo sua mensagem e seus dados de contato se você enviar o e-mail.',
    ),
  },
  {
    heading: t(
      'Préférence d’affichage',
      'Display preferences',
      'Preferencias de visualización',
      'Preferências de exibição',
    ),
    text: t(
      'Si vous choisissez le thème clair ou sombre, le site mémorise ce choix dans le stockage local de votre navigateur. Vous pouvez le modifier à tout moment ou l’effacer en supprimant les données de ce site dans votre navigateur.',
      'If you choose a light or dark theme, this site saves your preference in your browser’s local storage. You can change your preference at any time or remove it by clearing the site’s data in your browser.',
      'Si eliges el tema claro u oscuro, este sitio guarda tu elección en el almacenamiento local de tu navegador. Puedes cambiarla en cualquier momento o eliminarla borrando los datos de este sitio en tu navegador.',
      'Se você escolher o tema claro ou escuro, o site salva essa preferência no armazenamento local do seu navegador. Você pode alterá-la a qualquer momento ou removê-la apagando os dados deste site no navegador.',
    ),
  },
  {
    heading: t('Météo à Cotonou', 'Weather in Cotonou', 'El tiempo en Cotonou', 'Tempo em Cotonou'),
    text: t(
      'Pour afficher la météo, votre navigateur contacte Open-Meteo avec les coordonnées fixes de Cotonou. Open-Meteo reçoit votre adresse IP. Le site ne demande pas votre position.',
      'To display the weather, your browser contacts Open-Meteo using fixed coordinates for Cotonou. Open-Meteo receives your IP address. This site does not request your location.',
      'Para mostrar el tiempo, tu navegador consulta Open-Meteo con las coordenadas fijas de Cotonou. Open-Meteo recibe tu dirección IP. Este sitio no solicita tu ubicación.',
      'Para mostrar as condições do tempo, seu navegador consulta o Open-Meteo com as coordenadas fixas de Cotonou. O Open-Meteo recebe seu endereço IP. Este site não solicita sua localização.',
    ),
  },
  {
    heading: t('Mesure d’audience', 'Analytics', 'Estadísticas de visitas', 'Estatísticas de acesso'),
    text: t(
      'ChatGPT Sites héberge ce portfolio et comptabilise automatiquement les visiteurs uniques et les pages vues. Je peux consulter ces statistiques dans mon tableau de bord. Je n’ai ajouté aucun traceur publicitaire.',
      'ChatGPT Sites hosts this portfolio and automatically counts unique visitors and page views. I can see these statistics in my dashboard. I have not added any advertising trackers.',
      'ChatGPT Sites aloja este portafolio y cuenta automáticamente los visitantes únicos y las páginas vistas. Puedo consultar estas estadísticas en mi panel de control. No he añadido rastreadores publicitarios.',
      'O ChatGPT Sites hospeda este portfólio e contabiliza automaticamente os visitantes únicos e as visualizações de página. Posso consultar essas estatísticas no meu painel. Não adicionei rastreadores de publicidade.',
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
          back ? 'M20.25 12H10.5M10.5 5.25L3.75 12l6.75 6.75Z' : 'M3.75 12h9.75m0-6.75L20.25 12l-6.75 6.75Z'
        }
      />
    </svg>
  )
}

function CaseNote({ index }: { index: number }) {
  const item = work[index]
  const routing = item === flagship
  const pricing = item === pricingCase
  const sigma = item === sigmaCase
  const moreLabel = t('Autres réalisations', 'More projects', 'Otros proyectos', 'Outros projetos')
  const reveal = useReveal()
  return (
    <>
      <aside className="details-meta">
        <p className="details-label">
          {routing || pricing
            ? t(
                'Étude de cas phare',
                'Featured case study',
                'Caso de estudio destacado',
                'Estudo de caso em destaque',
              ) + (pricing ? ' 02' : ' 01')
            : t('Étude de cas', 'Case study', 'Caso de estudio', 'Estudo de caso')}
        </p>
        <p>{item.role}</p>
        <p>{item.company}</p>
        {item.year && <p>{item.year}</p>}
        {item.image === 'receipt' && (
          <a className="try-case" href="#spec">
            {t(
              'Tester la spécification',
              'Test the specification',
              'Probar la especificación',
              'Testar a especificação',
            )}
          </a>
        )}
        {pricing && (
          <a className="try-case" href="#simulation">
            {t(
              'Tester la date d’effet',
              'Test the effective date',
              'Probar la fecha de entrada en vigor',
              'Testar a data de início da vigência',
            )} <span aria-hidden="true">↓</span>
          </a>
        )}
        {sigma && (
          <a className="try-case" href="#tests">
            {t(
              'Voir les cas de test',
              'Explore test cases',
              'Ver los casos de prueba',
              'Ver os casos de teste',
            )} <span aria-hidden="true">↓</span>
          </a>
        )}
        {routing && (
          <a className="try-case" href="#simulation">
            {t(
              'Tester les trois scénarios',
              'Try all three scenarios',
              'Probar los tres escenarios',
              'Testar os três cenários',
            )} <span aria-hidden="true">↓</span>
          </a>
        )}
      </aside>
      <article className="details-article">
        <motion.h1 {...reveal}>
          {item.title.split(/(PI-SPI)/).map((part, i) =>
            part === 'PI-SPI' ? (
              <span key={i} className="whitespace-nowrap">
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </motion.h1>
        <motion.div {...reveal} className="details-text details-lead">
          <h2 className="details-label">{t('Le problème', 'The problem', 'El problema', 'O problema')}</h2>
          <p>{item.problem}</p>
        </motion.div>
        <motion.div {...reveal} className="details-outcome">
          <p className="details-metric">{item.metric}</p>
          <p className="details-small">{item.outcome}</p>
        </motion.div>
        <motion.figure {...reveal}>
          <div className="details-image">
            <img alt={item.alt} width={1600} height={1200} src={illustration(item.image)} />
          </div>
          {'topic' in item && (
            <figcaption className="details-meta">
              {t(
                'Maquette illustrative, sans données client.',
                'Illustrative mockup. No customer data is shown.',
                'Maqueta ilustrativa sin datos de clientes.',
                'Modelo ilustrativo sem dados de clientes.',
              )}
            </figcaption>
          )}
        </motion.figure>
        <motion.div {...reveal} className="details-text">
          <h2>
            {routing
              ? t(
                  'Comment isoler une erreur de routage ?',
                  'How do you isolate a routing error?',
                  '¿Cómo aislar un error de enrutamiento?',
                  'Como isolar um erro de roteamento?',
                )
              : 'analysisTitle' in item && item.analysisTitle
                ? item.analysisTitle
                : t('Analyse', 'Analysis', 'Análisis', 'Análise')}
          </h2>
          <p>{item.analysis}</p>
        </motion.div>
        <motion.div {...reveal} className="details-text">
          <h2>
            {'contributionTitle' in item && item.contributionTitle
              ? item.contributionTitle
              : t('Ma contribution', 'My contribution', 'Mi contribución', 'Minha contribuição')}
          </h2>
          <p>{item.contribution}</p>
        </motion.div>
        <motion.div {...reveal} className="details-text">
          <h2>
            {'resultTitle' in item
              ? item.resultTitle
              : t('Livrable', 'What I delivered', 'Lo que entregué', 'O que entreguei')}
          </h2>
          <p>{item.deliverable}</p>
        </motion.div>
        {pricing && (
          <motion.div {...reveal}>
            <PricingLab />
          </motion.div>
        )}
        {sigma && (
          <motion.div {...reveal}>
            <SigmaChecks />
            <div className="case-download">
              <a href={localize('/work/validation-recus#spec')}>
                {t(
                  'Voir aussi la spécification d’un reçu de paiement',
                  'Explore the payment receipt specification',
                  'Ver también la especificación de un recibo de pago',
                  'Ver também a especificação de um comprovante de pagamento',
                )}
              </a>
            </div>
          </motion.div>
        )}
        {item.image === 'receipt' && (
          <motion.div {...reveal}>
            <ReceiptTicket />
          </motion.div>
        )}
        {item.href === '/work/processus-support' && (
          <motion.div {...reveal}>
            <SupportMap />
          </motion.div>
        )}
        {routing ? (
          <>
            <motion.div {...reveal}>
              <RoutingLab />
            </motion.div>
            <motion.div {...reveal} className="routing-plan">
              <RoutingDecision />
            </motion.div>
          </>
        ) : (
          <motion.div {...reveal} className="details-text">
            <h2>{t('Ce que je mesurerais', 'What I’d measure', 'Qué mediría', 'O que eu mediria')}</h2>
            <ul>
              {item.indicators.map((indicator) => (
                <li key={indicator}>{indicator}</li>
              ))}
            </ul>
          </motion.div>
        )}
        <motion.p {...reveal} className="details-label">
          {moreLabel}
        </motion.p>
        <motion.nav {...reveal} aria-label={moreLabel} className="details-more">
          {[...work.slice(index + 1), ...work.slice(0, index)].slice(0, 3).map((entry) => (
            <a key={entry.href} href={localize(entry.href)}>
              <span className="details-meta">{entry.year || entry.role}</span>
              <h3>{entry.title}</h3>
              <Arrow />
            </a>
          ))}
        </motion.nav>
        <motion.a {...reveal} href={localize('/#work')} className="details-back">
          <Arrow back />{' '}
          {t('Toutes les réalisations', 'All projects', 'Todos los proyectos', 'Todos os projetos')}
        </motion.a>
      </article>
    </>
  )
}

function Privacy() {
  const reveal = useReveal()
  return (
    <>
      <p className="details-label">{t('Informations', 'Information', 'Información', 'Informações')}</p>
      <article className="details-article">
        <motion.h1 {...reveal}>{t('Confidentialité', 'Privacy', 'Privacidad', 'Privacidade')}</motion.h1>
        <motion.p {...reveal} className="details-notice details-small">
          {t(
            'Pour toute question sur vos données, vous pouvez m’écrire à',
            'If you have questions about your data, email me at',
            'Si tienes preguntas sobre tus datos, escríbeme a',
            'Se tiver dúvidas sobre seus dados, escreva para',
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
  useEffect(() => {
    const anchor = location.hash.slice(1)
    if (anchor)
      document.fonts.ready.then(() =>
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' }),
      )
  }, [])
  const index = work.findIndex((item) => item.href === path)
  return (
    <main className="details-page" data-privacy={index < 0 || undefined}>
      <div className="details-grid">{index < 0 ? <Privacy /> : <CaseNote key={path} index={index} />}</div>
    </main>
  )
}

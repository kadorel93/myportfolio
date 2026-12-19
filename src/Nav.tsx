import { t, en, localize, languageHref, canonicalPath } from './locale'
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { profile } from './data'
import './nav.css'

const links = [
  ['Portfolio', '/#work'],
  [t('Mon CV', 'My Resume'), '/cv'],
  ['Contact', '/#contact'],
]

function initialTheme() {
  if (import.meta.env.SSR) return 'light'
  try {
    const saved = localStorage.getItem('present-theme')
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    /* Storage may be disabled. */
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function ThemeButton() {
  const [theme, setTheme] = useState(initialTheme)
  const next = theme === 'light' ? 'dark' : 'light'
  const title =
    next === 'dark'
      ? t('Passer au thème sombre', 'Switch to dark mode')
      : t('Passer au thème clair', 'Switch to light mode')

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggle() {
    setTheme(next)
    try {
      localStorage.setItem('present-theme', next)
    } catch {
      /* Still change the theme in the current tab. */
    }
  }

  return (
    <button className="nav-theme" type="button" onClick={toggle} title={title} aria-label={title}>
      <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 2a8 8 0 0 0 0 16Z" fill="currentColor" />
      </svg>
    </button>
  )
}

export function AvailabilityDot() {
  return <span className="availability-dot" aria-hidden="true" />
}

export function Header() {
  const [expanded, setExpanded] = useState(false)
  const [hash, setHash] = useState(location.hash)
  const [query, setQuery] = useState(location.search)
  useLayoutEffect(() => {
    const sync = () => setQuery(location.search)
    window.addEventListener('paymentfilters', sync)
    return () => window.removeEventListener('paymentfilters', sync)
  }, [])
  const menuButton = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    // Keep language links on the section being read, even after manual scrolling.
    // Leave the URL and the browser's back stack to actual link navigation.
    const anchors = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main.home > section[id], .home .education[id], .home #contact, .home .skill[id]',
      ),
    )
    if (!anchors.length) {
      const followAnchor = () => setHash(location.hash)
      window.addEventListener('hashchange', followAnchor)
      return () => window.removeEventListener('hashchange', followAnchor)
    }
    let frame = 0
    const update = () => {
      frame = 0
      const threshold = Math.min(innerHeight * 0.3, 240)
      let id = ''
      for (const anchor of anchors) {
        const offset = parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0
        if (anchor.getBoundingClientRect().top > Math.max(offset + 2, threshold)) break
        id = anchor.id
      }
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) id = 'contact'
      setHash(id ? '#' + id : '')
    }
    const queueUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    queueUpdate()
    window.addEventListener('scroll', queueUpdate, { passive: true })
    window.addEventListener('resize', queueUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queueUpdate)
      window.removeEventListener('resize', queueUpdate)
    }
  }, [])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (expanded && event.key === 'Escape') {
        setExpanded(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [expanded])

  const items = links.map(([name, href]) => {
    const activePage = canonicalPath === href
    const activeSection = canonicalPath + hash === href
    return (
      <a
        key={href}
        href={localize(href)}
        onClick={() => setExpanded(false)}
        aria-current={activePage ? 'page' : activeSection ? 'location' : undefined}
      >
        {name}
      </a>
    )
  })

  return (
    <header
      className="present-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
      }}
    >
      <div className="nav-bar">
        <a className="nav-brand" onClick={() => setExpanded(false)} href={localize('/')}>
          {profile.name}
        </a>
        <nav className="nav-links" aria-label={t('Navigation principale', 'Main navigation')}>
          {items}
        </nav>
        <nav className="nav-language" aria-label={t('Langue', 'Language')}>
          <a
            hrefLang="fr"
            lang="fr"
            aria-label="Français"
            aria-current={!en ? 'true' : undefined}
            href={languageHref(false, hash, query)}
          >
            FR
          </a>
          <span aria-hidden="true">/</span>
          <a
            hrefLang="en"
            lang="en"
            aria-label="English"
            aria-current={en ? 'true' : undefined}
            href={languageHref(true, hash, query)}
          >
            EN
          </a>
        </nav>
        <ThemeButton />
        <button
          ref={menuButton}
          className="nav-toggle"
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-label={expanded ? t('Fermer le menu', 'Close menu') : t('Ouvrir le menu', 'Open menu')}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden="true"
            stroke="currentColor"
            fill="none"
            strokeLinecap="round"
            strokeWidth="1.5"
          >
            <path
              d={
                expanded
                  ? 'M18.75 5.25 5.25 18.75 M18.75 18.75 5.25 5.25'
                  : 'M3.75 6h16.5 M3.75 12h16.5 M3.75 18h16.5'
              }
            />
          </svg>
        </button>
      </div>
      {expanded && (
        <motion.nav
          className="nav-drawer"
          aria-label={t('Navigation principale', 'Main navigation')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {items}
        </motion.nav>
      )}
    </header>
  )
}

export function openContact() {
  window.dispatchEvent(new Event('present:contact'))
}

function draftMessage(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const sender = [data.get('name'), data.get('company'), data.get('email')].filter(Boolean).join('\r\n')
  const body = `${data.get('message')}\r\n\r\n${sender}`
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(t('Message de ', 'Message from ') + data.get('name'))}&body=${encodeURIComponent(body)}`
}

function ContactDialog({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [copyStatus, setCopyStatus] = useState('')
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus(t('Adresse copiée.', 'Address copied.'))
    } catch {
      setCopyStatus(t('Sélectionnez et copiez l’adresse ci-dessus.', 'Select and copy the address above.'))
    }
  }
  const reduceMotion = useReducedMotion()
  useLayoutEffect(() => {
    const node = dialog.current!
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    node.showModal()
    return () => {
      root.style.overflow = overflow
      node.close()
    }
  }, [])

  return (
    <motion.dialog
      className="present-dialog"
      ref={dialog}
      aria-labelledby="message-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="message-panel">
        <div className="message-head">
          <h3 id="message-title">{t('Écrire un message', 'Write a message')}</h3>
          <button type="button" onClick={close}>
            {t('Fermer', 'Close')}
          </button>
        </div>
        <motion.p
          className="message-intro"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {t(
            'Votre messagerie s’ouvrira avec un brouillon. Vous pourrez le relire avant de l’envoyer.',
            'Your email app will open a draft. You can review it before sending.',
          )}
        </motion.p>
        <div className="email-fallback">
          <p>{t('Vous utilisez un webmail ?', 'Using webmail?')}</p>
          <span>{profile.email}</span>{' '}
          <button type="button" onClick={copyAddress}>{t('Copier l’adresse', 'Copy address')}</button>
          <p role="status">{copyStatus}</p>
        </div>
        <form onSubmit={draftMessage}>
          <div className="message-row">
            <label>
              {t('Nom', 'Name')}
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label>
              {t('Adresse e-mail', 'Email address')}
              <input type="email" name="email" autoComplete="email" required />
            </label>
          </div>
          <label>
            {t('Entreprise', 'Company')}
            <input
              type="text"
              name="company"
              autoComplete="organization"
              placeholder={t('Facultatif', 'Optional')}
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              placeholder={t('De quoi souhaitez-vous discuter ?', 'What would you like to discuss?')}
              required
            />
          </label>
          <p className="message-privacy">
            {t('Consultez la', 'Read the')}{' '}
            <a href={localize('/privacy')}>{t('politique de confidentialité', 'privacy policy')}</a>.
          </p>
          <p className="message-notice">
            {t(
              'Merci de ne pas inclure d’informations confidentielles.',
              'Please leave out any confidential information.',
            )}
          </p>
          <motion.button type="submit" whileTap={{ scale: 0.98 }} className="message-send">
            {t('Ouvrir ma messagerie', 'Open my email app')}
          </motion.button>
        </form>
      </div>
    </motion.dialog>
  )
}

export function Modals() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const show = () => setVisible(true)
    window.addEventListener('present:contact', show)
    return () => window.removeEventListener('present:contact', show)
  }, [])
  return <AnimatePresence>{visible && <ContactDialog close={() => setVisible(false)} />}</AnimatePresence>
}

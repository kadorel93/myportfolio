import { useEffect, useState } from 'react'
import { lang, t } from './locale'

const clock = new Intl.DateTimeFormat(lang, {
  timeZone: 'Africa/Porto-Novo',
  hourCycle: 'h23',
  hour: '2-digit',
  minute: '2-digit',
})

export function Time() {
  // Keep the static fallback independent of the time the site was built.
  const [time, setTime] = useState(() => (import.meta.env.SSR ? '' : clock.format()))
  useEffect(() => {
    let timer: number
    function update() {
      window.clearTimeout(timer)
      setTime(clock.format())
      timer = window.setTimeout(update, 60_000 - (Date.now() % 60_000))
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return (
    <span className="local-time">
      {time && <time dateTime={time}>{time}</time>}
      <span className={time ? 'utc-offset' : undefined}> UTC+1</span>
    </span>
  )
}

const forecast =
  'https://api.open-meteo.com/v1/forecast?latitude=6.37&longitude=2.43&current=temperature_2m,weather_code,is_day&timeformat=unixtime'
const refreshPeriod = 15 * 60_000

function condition(code: number, day: boolean) {
  if (code === 0) return day ? 'sun' : 'moon'
  if (code === 1 || code === 2) return 'partial'
  if (code === 3) return 'cloud'
  if (code === 45 || code === 48) return 'fog'
  if (code >= 95) return 'storm'
  if (code >= 51) return 'rain'
  return 'temperature'
}

const labels = {
  sun: t('Ensoleillé', 'Sunny', 'Soleado', 'Ensolarado'),
  moon: t('Ciel dégagé', 'Clear night', 'Noche despejada', 'Noite de céu limpo'),
  partial: t('Ciel peu nuageux', 'Partly cloudy', 'Parcialmente nublado', 'Parcialmente nublado'),
  cloud: t('Ciel couvert', 'Overcast', 'Cubierto', 'Céu encoberto'),
  fog: t('Brouillard', 'Fog', 'Niebla', 'Neblina'),
  storm: t('Orage', 'Thunderstorm', 'Tormenta', 'Trovoada'),
  rain: t('Pluie', 'Rain', 'Lluvia', 'Chuva'),
  temperature: t('Température', 'Temperature', 'Temperatura', 'Temperatura'),
}
type Observation = { degrees: number; sky: keyof typeof labels; day: boolean }

function Sky({ sky, day }: Observation) {
  const partial = sky === 'partial'
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {(sky === 'sun' || sky === 'moon' || partial) && (
        <g transform={partial ? 'translate(0 0) scale(.65)' : undefined}
          strokeWidth={partial ? 2.35 : 1.7}>
          {day ? (
            <>
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
            </>
          ) : <path d="M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z" />}
        </g>
      )}
      {partial && <path d="M9 20h9a4 4 0 0 0 .7-7.9 5 5 0 0 0-9.6 1A3.5 3.5 0 0 0 9 20Z" fill="#252525" />}
      {['cloud', 'rain', 'storm'].includes(sky) && (
        <path d="M6 16a4.5 4.5 0 0 1-.3-9 6.5 6.5 0 0 1 12.4 1A4 4 0 0 1 18 16Z"
          transform={sky === 'cloud' ? 'translate(0 2)' : undefined} />
      )}
      {sky === 'rain' && <path d="m8 19-1 2m6-2-1 2m6-2-1 2" />}
      {sky === 'storm' && <path d="m14 13-4 5h4l-3 4" />}
      {sky === 'fog' && <path d="M4 6h13M7 10h14M3 14h11M8 18h12" />}
      {sky === 'temperature' && <path d="M9 14V5a3 3 0 1 1 6 0v9a5 5 0 1 1-6 0ZM12 10v7" />}
    </svg>
  )
}

function Weather() {
  const [weather, setWeather] = useState<Observation | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    let lastAttempt = 0
    async function refresh() {
      if (document.hidden || Date.now() - lastAttempt < refreshPeriod) return
      lastAttempt = Date.now()
      try {
        const response = await fetch(forecast, {
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
        })
        if (!response.ok) throw new Error('Weather unavailable')
        const { current } = await response.json()
        const age = Date.now() - current.time * 1000
        if (!Number.isFinite(current.temperature_2m) || !(age >= -refreshPeriod && age < 2 * refreshPeriod))
          throw new Error('Missing or stale weather')
        if (!controller.signal.aborted) {
          const day = current.is_day === 1
          setWeather({ degrees: Math.round(current.temperature_2m), sky: condition(current.weather_code, day), day })
        }
      } catch {
        if (!controller.signal.aborted) setWeather(null)
      }
    }
    refresh()
    const timer = window.setInterval(refresh, 60_000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      controller.abort()
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  if (!weather) return null
  const description = labels[weather.sky] + ' · ' + weather.degrees + ' °C · Open-Meteo'
  return (
    <a className="weather" href="https://open-meteo.com/" target="_blank"
      rel="noopener noreferrer" aria-label={description} title={description}>
      <Sky {...weather} />
      {weather.degrees} °C
    </a>
  )
}

export function CotonouCaption() {
  return (
    <figcaption className="cotonou">
      <span className="local-info">
        Cotonou <span aria-hidden="true">·</span> <Time />
        <Weather />
      </span>
      <a className="discover" target="_blank" rel="noopener noreferrer"
        href={lang === 'fr' ? 'https://benintourisme.bj/' : `https://benintourisme.bj/${lang}/`}>
        <span className="benin-flag" aria-hidden="true" />
        {t('Découvrir le Bénin', 'Discover Benin', 'Descubre Benín', 'Conheça o Benim')}
      </a>
    </figcaption>
  )
}

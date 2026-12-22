import { t } from './locale'

// The live clock, the Open-Meteo weather and the tourism link were removed in December 2026.
export function CotonouCaption() {
  return (
    <figcaption className="cotonou">
      <span className="local-info">{t('Cotonou, Bénin', 'Cotonou, Benin')}</span>
    </figcaption>
  )
}

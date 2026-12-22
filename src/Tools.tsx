import type { CSSProperties } from 'react'
import { tools } from './data'

// The caption is searchable in the PDF. The marks below it repeat the same names.
export function Tools() {
  return (
    <div className="tool-content">
      <p className="tool-names">
        {tools.map(([, name]) => name.replaceAll(' ', '\u00a0')).join('\u00a0· ')}
      </p>
      <ul className="tool-list" aria-hidden="true">
        {tools.map(([slug, name, brand]) => (
          <li
            key={slug}
            title={name}
            style={
              {
                maskImage: 'url(/tools/mono/' + slug + '.svg)',
                ...(brand ? { '--brand': brand } : {}),
              } as CSSProperties
            }
          />
        ))}
      </ul>
    </div>
  )
}

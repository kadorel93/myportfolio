import { renderToStaticMarkup } from 'react-dom/server'
import { Page } from '../src/Page'

export const markup = renderToStaticMarkup(<Page />)
  // Keep the default scenario and its values readable as a static snapshot.
  .replaceAll('<button ', '<button disabled ')
  .replace(/ style="opacity:0;transform:translateY\(\d+px\)"/g, '')

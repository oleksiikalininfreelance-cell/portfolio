// Used only at build time: renders the page to HTML so search engines and
// link previews see the full text without running JavaScript.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import site from './content/site.json'
import casesFile from './content/cases.json'

export function render() {
  return renderToString(<App />)
}

export { site, casesFile }

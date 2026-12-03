import { renderToString } from 'react-dom/server'
import App from './App'

// Used at build time only: renders the page to HTML so crawlers that don't run JS see the content
export function render() {
  return renderToString(<App />)
}

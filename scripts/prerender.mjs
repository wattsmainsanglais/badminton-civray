// Runs after the client and SSR builds: puts the rendered page into dist/index.html
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { render } = await import(pathToFileURL(resolve('dist-server/entry-server.js')).href)
const html = await readFile('dist/index.html', 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('root div not found in dist/index.html')
await writeFile('dist/index.html', html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`))
await rm('dist-server', { recursive: true, force: true })
console.log('prerendered dist/index.html')

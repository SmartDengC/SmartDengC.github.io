import { readFile, writeFile } from 'node:fs/promises'
import { pages, render } from '../.vite-ssr/entry-server.js'

const placeholder = '<!--app-html-->'
for (const [name, component] of Object.entries(pages)) {
  const target = new URL(`../dist/${name}`, import.meta.url)
  const html = await readFile(target, 'utf8')
  if (!html.includes(placeholder)) throw new Error(`Missing Vue mount placeholder in ${name}`)
  const content = await render(component)
  await writeFile(target, html.replace(placeholder, () => content))
}

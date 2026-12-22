// Bundle the production assets into one HTML file for opening from Finder.
// The deployable dist/ directory stays untouched by the inlining step.
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const read = (file) => readFile(file, 'utf8')
let page = await read('dist/index.html')
const script = page.match(/<script [^>]*src="([^"]+\.js)"[^>]*><\/script>/)
const style = page.match(/<link [^>]*href="([^"]+\.css)"[^>]*>/)
if (!script || !style) throw Error('Expected one script and one stylesheet.')
const js = await read(join('dist', script[1]))
const css = await read(join('dist', style[1]))
const dependencyNotices = (await Promise.all(['react', 'react-dom', 'scheduler', '@fontsource-variable/inter']
  .map(async (dependency) => dependency + '\n' + await read('node_modules/' + dependency + '/LICENSE'))))
  .join('\n\n')
const notices = dependencyNotices + '\n\nJost\n' + await read('public/Jost-OFL.txt')
await writeFile('dist/notices.txt', notices)
const program = js.replace(/<\/script/gi, '<\\/script')
page = page.replace(style[0], () => '<style>' + css + '</style>')
  .replace(script[0], '')
  .replace('</body>', () => '<script type="module">' + program + '</script></body>')
// Keep the full licenses as plain text, outside the rendered page.
page += '\n<!--\n' + notices.replaceAll('--', '- -') + '\n-->\n'
if (/<(?:script|link)\s+[^>]*(?:src|href)="\.\//i.test(page) || /url\((?!['"]?data:)/i.test(css)) {
  throw Error('The offline preview still links to an external asset.')
}
await mkdir('portable', { recursive: true })
await writeFile('portable/Jingxian-Chen.html', page)

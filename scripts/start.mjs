// The downloaded archive can serve its own bundled HTML without installing npm dependencies.
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { execFile } from 'node:child_process'

const file = new URL('../portable/Jingxian-Chen.html', import.meta.url)
const html = await readFile(file).catch(error => {
  if (error.code !== 'ENOENT') throw error
  console.error('First build the local copy with npm ci && npm run build.')
  process.exit(1)
})
const server = createServer((request, response) => {
  if (request.method !== 'HEAD' && request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }
  const route = request.url.split('?')[0]
  if (route !== '/' && route !== '/index.html') {
    response.writeHead(404).end()
    return
  }
  response.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': html.byteLength,
    'Cache-Control': 'no-store',
  })
  response.end(request.method === 'HEAD' ? undefined : html)
})

const host = '127.0.0.1'
const option = process.argv.indexOf('--port')
const port = option === -1 ? 4173 : Number(process.argv[option + 1])
if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Invalid --port value.')
server.once('error', error => {
  if (error.code !== 'EADDRINUSE' || process.argv.includes('--strictPort')) throw error
  server.listen(0, host)
})
server.on('listening', () => {
  const url = 'http://' + host + ':' + server.address().port + '/'
  console.log('Jingxian Chen  ' + url + '   (Ctrl+C to stop)')
  if (process.platform === 'darwin') execFile('open', [url], () => {})
})
server.listen(port, host)

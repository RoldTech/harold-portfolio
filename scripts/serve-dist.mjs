// Static server for ./dist that applies the SAME headers as production (public/_headers) and serves 404.html for
// unknown paths. Used by the e2e tests so CSP/security headers are tested for real, not assumed.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
const port = Number(process.env.PORT || 4173)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json' }

export function parseHeaders(text) {
  const rules = []
  let cur = null
  for (const raw of text.split('\n')) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue
    if (!/^\s/.test(raw)) rules.push((cur = { pattern: raw.trim(), headers: {} }))
    else if (cur) {
      const i = raw.indexOf(':')
      cur.headers[raw.slice(0, i).trim()] = raw.slice(i + 1).trim()
    }
  }
  return rules
}
const matches = (pattern, path) => (pattern.endsWith('/*') ? path.startsWith(pattern.slice(0, -1)) || pattern === '/*' : pattern === path)

const rules = parseHeaders(await readFile(join(root, '_headers'), 'utf8'))

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x')
  let path = decodeURIComponent(url.pathname)
  const rel = normalize(path).replace(/^(\.\.[/\\])+/, '')
  let file = join(root, rel === '/' ? 'index.html' : rel)
  let status = 200
  try {
    if (!file.startsWith(root)) throw new Error('outside root')
    const s = await stat(file)
    if (s.isDirectory()) file = join(file, 'index.html')
    await stat(file)
  } catch {
    file = join(root, '404.html')
    status = 404
    path = '/404.html'
  }
  const headers = { 'Content-Type': types[extname(file)] || 'application/octet-stream' }
  const effective = status === 404 ? '/404.html' : path === '/' ? '/' : path
  for (const r of rules) if (matches(r.pattern, effective) || (status === 200 && file.endsWith('index.html') && r.pattern === '/')) Object.assign(headers, r.headers)
  let body = await readFile(file)
  // production hosts compress text assets; do the same so performance numbers are representative
  if (/^text\/|javascript|json|svg/.test(headers['Content-Type']) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    body = gzipSync(body)
    headers['Content-Encoding'] = 'gzip'
    headers['Vary'] = 'Accept-Encoding'
  }
  res.writeHead(status, headers)
  res.end(body)
}).listen(port, () => console.log(`serving dist on http://localhost:${port}`))

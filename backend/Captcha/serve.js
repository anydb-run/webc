import { mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { compScan } from '../../pkg/compile/src/scan.js'
import { componentBuild } from '../../pkg/cli/src/cmd/pub.js'
import { depClosure } from '../../pkg/cli/src/lib/depScan.js'
import routes from './_.js'
import { MAX_ANSWER_SIZE } from '@i18n.site/captcha/rule.js'

// The local demo needs the unpublished API adapter. Keep it out of release artifacts.
const cwd = resolve(import.meta.dirname, '../..'),
  ui = resolve(cwd, 'ui'),
  root = resolve(cwd, '.cache/captcha'),
  names = new Set(depClosure(ui, ['Bg', '$i18n', 'Captcha.api'])),
  components = compScan(ui, names),
  page = Bun.file(new URL('index.html', import.meta.url)),
  endpoints = routes(),
  origin = 'http://127.0.0.1:3000'

rmSync(root, { recursive: true, force: true })
mkdirSync(root, { recursive: true })
await componentBuild(
  { cwd, ui_root: ui, webc_ui_root: ui, from: 'zh', out_dir: root },
  components
)

// The WebC dev page can also mount this demo, without a global CORS policy.
for (const route of Object.values(endpoints)) {
  const { POST } = route
  route.OPTIONS = () =>
    new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '600'
      }
    })
  route.POST = async (req) => {
    const res = await POST(req)
    res.headers.set('Access-Control-Allow-Origin', origin)
    return res
  }
}

const server = Bun.serve({
  hostname: '127.0.0.1',
  port: Number(Bun.env.PORT ?? 18763),
  maxRequestBodySize: MAX_ANSWER_SIZE,
  routes: {
    ...endpoints,
    '/': { GET: () => new Response(page) },
    '/ui/*': {
      GET: (req) => {
        const path = new URL(req.url).pathname.slice(4)
        if (!/^[\w$-]+(?:[./][\w$-]+)*\.js$/.test(path))
          return new Response(null, { status: 404 })
        return new Response(Bun.file(resolve(root, 'c', path)))
      }
    }
  }
})

console.log('Captcha · ' + server.url)

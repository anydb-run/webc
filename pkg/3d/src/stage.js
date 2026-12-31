import { browserSession } from './driver/_.js'
import { STAGE_STYLE } from './bundle.js'

const HTML =
  '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
  STAGE_STYLE +
  'body{margin:0;display:grid;place-items:center;height:100vh;overflow:hidden}</style></head><body><div id="wrap"><canvas id="c"></canvas></div><script type="module" src="/stage.js"></script></body></html>'

// Scope the local origin and the driver to the same task, including failed starts.
export default async (browser, bundle, run, session) => {
  using srv = Bun.serve({
    port: 0,
    hostname: '127.0.0.1',
    fetch: (req) =>
      new URL(req.url).pathname === '/stage.js'
        ? new Response(bundle, {
            headers: { 'content-type': 'text/javascript' }
          })
        : new Response(HTML, { headers: { 'content-type': 'text/html' } })
  })
  await using local = session ? null : browserSession()
  const [evaluate, shot, ready] = await (session ?? local).page(
    srv.url.href,
    browser
  )
  await ready()
  return await run(evaluate, shot)
}

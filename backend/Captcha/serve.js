import routes from './_.js'
import { MAX_ANSWER_SIZE } from '../../ui/Captcha/js/answer.js'

const root = new URL('../../dist/pub/', import.meta.url),
  page = Bun.file(new URL('index.html', import.meta.url)),
  endpoints = await routes(),
  origin = 'http://127.0.0.1:3000'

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
        return new Response(Bun.file(new URL(path, root)))
      }
    }
  }
})

console.log('Captcha · ' + server.url)

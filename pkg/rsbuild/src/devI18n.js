import { watch } from 'node:fs'
import { join, resolve } from 'node:path'
import diagnostic from '@webc.site/compile/diagnostic.js'
import { isDir, isPathIn } from '@webc.site/compile/fs.js'
import { devLangCode } from '@webc.site/compile/intl/compile.js'
import { DEV_I18N_PREFIX, I18N_WATCH_PATH } from './const.js'
import { sseHub } from './sse.js'

const DEBOUNCE_MS = 50,
  dictionaryWatch = (dir, key, invalidate) => {
    let timer
    const watcher = watch(dir, { recursive: true }, (_, file) => {
      if (file && !String(file).endsWith('.nt')) return
      clearTimeout(timer)
      timer = setTimeout(invalidate, DEBOUNCE_MS, key)
    })
    return () => {
      clearTimeout(timer)
      watcher.close()
    }
  }

// Standalone demos own an event stream. The full site already has one.
export default (api, root, from, onI18n) => {
  const hub = onI18n ? null : sseHub(),
    invalidate = onI18n ?? hub.broadcast,
    close_map = new Map()
  api.onBeforeStartDevServer(({ server }) => {
    server.middlewares.use(async (req, res, next) => {
      const [path] = (req.url || '').split('?')
      if (hub && path === I18N_WATCH_PATH) return hub.serve(req, res)
      if (!path.startsWith(DEV_I18N_PREFIX) || !path.endsWith('.js'))
        return next()
      const slash = path.lastIndexOf('/')
      if (slash <= DEV_I18N_PREFIX.length) return next()
      const key = path.slice(DEV_I18N_PREFIX.length, slash),
        lang = path.slice(slash + 1, -3),
        dir = resolve(root, key),
        i18n = join(dir, 'i18n')
      if (
        !isPathIn(root, dir) ||
        !isDir(i18n) ||
        !/^[a-zA-Z0-9_-]+$/.test(lang)
      ) {
        res.statusCode = 404
        res.end('// i18n dir not found: ' + key)
        return
      }
      if (!close_map.has(key))
        close_map.set(key, dictionaryWatch(i18n, key, invalidate))
      let code
      try {
        code = await devLangCode(dir, from, lang)
      } catch (err) {
        const message = diagnostic(err)
        if (message === undefined) throw err
        console.error(message)
        res.writeHead(500, {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-store'
        })
        res.end('Invalid translation for ' + key + '/' + lang)
        return
      }
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8')
      res.end(code)
    })
  })
  api.onCloseDevServer(() => {
    for (const close of close_map.values()) close()
    close_map.clear()
    hub?.close()
  })
}

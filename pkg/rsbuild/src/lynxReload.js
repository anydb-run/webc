import { networkInterfaces } from 'node:os'

export const RELOAD_PATH = '/_webc_reload',
  // Return first non-internal IPv4 address on host for mobile device preview
  lanIpFind = () => {
    const net_map = networkInterfaces()
    for (const iface_li of Object.values(net_map)) {
      if (!iface_li) continue
      for (const info of iface_li) {
        if (info.family === 'IPv4' && !info.internal) return info.address
      }
    }
    return ''
  },
  // Rsbuild SSE plugin notifying Lynx dev hosts on incremental rebuilds
  pluginLynxReload = () => {
    const client_set = new Set(),
      notify = () => {
        for (const res of client_set) {
          res.write('data: reload\n\n')
        }
      }

    return {
      name: 'webc:lynx-reload',
      setup(api) {
        api.onBeforeStartDevServer(({ server }) => {
          server.middlewares.use((req, res, next) => {
            const [pathname] = (req.url || '').split('?')
            if (pathname !== RELOAD_PATH) {
              next()
              return
            }
            res.writeHead(200, {
              'Content-Type': 'text/event-stream; charset=utf-8',
              'Cache-Control': 'no-cache',
              Connection: 'keep-alive'
            })
            res.write('retry: 1000\n\n')
            client_set.add(res)
            req.on('close', () => client_set.delete(res))
          })
        })

        api.onDevCompileDone(({ isFirstCompile, stats }) => {
          if (!isFirstCompile && !stats?.hasErrors?.()) notify()
        })
      }
    }
  }

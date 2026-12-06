import { networkInterfaces } from 'node:os'
import { sseHub } from './sse.js'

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
    const hub = sseHub()
    return {
      name: 'webc:lynx-reload',
      setup(api) {
        api.onBeforeStartDevServer(({ server }) => {
          server.middlewares.use((req, res, next) => {
            const [pathname] = (req.url || '').split('?')
            if (pathname !== RELOAD_PATH) return next()
            hub.serve(req, res)
          })
        })

        api.onDevCompileDone(({ isFirstCompile, stats }) => {
          if (!isFirstCompile && !stats?.hasErrors?.()) hub.broadcast('reload')
        })

        api.onCloseDevServer?.(() => hub.close())
      }
    }
  }

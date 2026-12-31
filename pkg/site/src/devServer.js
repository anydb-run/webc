import GREEN from '@3-/log/GREEN.js'
import { createRsbuild } from '@rsbuild/core'
import { devServer } from '@webc.site/rsbuild'

// Both preview modes must report the actual listening port, including port zero.
export default async (config, cwd, port, host) => {
  config.server = devServer(cwd, port, host)
  const builder = await createRsbuild({ rsbuildConfig: config }),
    web = await builder.startDevServer(),
    url = web.urls[0] ?? 'http://' + host + ':' + web.port + '/'
  GREEN(url)
  return { web, url }
}

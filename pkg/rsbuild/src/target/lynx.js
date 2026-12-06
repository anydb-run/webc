import { join, resolve } from 'node:path'
import { pluginLynx } from '@lynx-js/rsbuild-plugin'
import lynxCss from './lynxCss.js'

const INCLUDE_LI = [
    /@lynx-js[\\/]lynx-runtime/,
    /@webc\.site[\\/]/,
    /@i18n\.site[\\/]/
  ],
  TEMPLATE_CSS_OPTS = {
    enableCSSInheritance: true,
    enableCSSInvalidation: true,
    enableRemoveCSSScope: true,
    removeDescendantSelectorScope: true
  },
  // Enable CSS inheritance, invalidation, and unscoped descendant matching in Lynx templates
  lynxTemplateTune = () => ({
    name: 'webc:lynx-template-tune',
    setup: (api) => {
      api.modifyBundlerChain({
        order: 'post',
        handler: (chain) => {
          Object.keys(chain.plugins.entries()).forEach((name) => {
            if (name.includes(':template:')) {
              chain
                .plugin(name)
                .tap(([opts = {}]) => [{ ...opts, ...TEMPLATE_CSS_OPTS }])
            }
          })
        }
      })
    }
  })

// Build Rsbuild plugin and environment config for Lynx target
export default ({
  cwd,
  entry,
  define,
  out_dir,
  is_prod,
  ws_pkg_root,
  alias
}) => {
  const lynx_src = join(ws_pkg_root, 'lynx', 'src'),
    runtime_dist = join(
      ws_pkg_root,
      'lynx',
      'node_modules',
      '@lynx-js',
      'lynx-runtime',
      'dist'
    ),
    lynx_alias = {
      '@webc.site/lynx': join(lynx_src, 'papi.js'),
      '@webc.site/lynx/page.js': join(lynx_src, 'page.js'),
      '@webc.site/lynx/clip.js': join(lynx_src, 'clip.js'),
      '@webc.site/lynx/scroll.js': join(lynx_src, 'scroll.js'),
      '@webc.site/lynx/bridge.js': join(lynx_src, 'bridge.js'),
      '@lynx-js/lynx-runtime/mts': join(runtime_dist, 'mts.js'),
      '@lynx-js/lynx-runtime/bts': join(runtime_dist, 'bts.js'),
      ...alias,
      '@webc.site/web': join(lynx_src, 'papi.js'),
      '@webc.site/web/clip.js': join(lynx_src, 'clip.js'),
      '@webc.site/web/scroll.js': join(lynx_src, 'scroll.js')
    }

  return {
    plugins: [pluginLynx(), lynxTemplateTune()],
    environment: {
      source: { entry, define, include: INCLUDE_LI },
      resolve: { alias: lynx_alias },
      tools: {
        lightningcssLoader: false,
        postcss: {
          postcssOptions: {
            plugins: [lynxCss()]
          }
        }
      },
      performance: {
        chunkSplit: { strategy: 'all-in-one' }
      },
      output: {
        distPath: { root: resolve(cwd, out_dir, 'lynx') },
        cleanDistPath: is_prod
      }
    }
  }
}

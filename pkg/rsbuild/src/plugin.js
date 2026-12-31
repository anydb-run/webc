import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { realDir } from '@webc.site/compile/fs.js'
import { DEFAULT_FROM, MODE_DEV, MODE_PROD } from '@webc.site/compile/const.js'
import { extMapBuild } from '@webc.site/compile/intl/scan.js'
import { i18nFile } from '@webc.site/compile'
import svgDataUrl from '@webc.site/compile/svgDataUrl.js'
import { domCompile } from '@webc.site/pugc'
import { runtimeMapBuild } from './boot.js'
import devI18n from './devI18n.js'
import { stylCompile } from './stylCheck.js'

const svgUrl = (buf) => svgDataUrl(buf.toString()),
  // Resolve optional @webc.site/3d/loader.js only when installed by the project.
  wgslLoaderFind = (root_dir) => {
    try {
      return createRequire(join(root_dir, 'package.json')).resolve(
        '@webc.site/3d/loader.js'
      )
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error
      return ''
    }
  }

export const pluginWebc = ({
    cwd = process.cwd(),
    from_lang = DEFAULT_FROM,
    ext_dir,
    is_prod = false,
    manifest = {},
    demo_manifest = {},
    pug_dirs = [],
    onI18n
  } = {}) => {
    const root_dir = realDir(cwd),
      ext_map = extMapBuild(root_dir, ext_dir)

    return {
      name: 'webc:rsbuild',
      setup: (api) => {
        const wgsl_loader = is_prod ? wgslLoaderFind(root_dir) : ''
        api.modifyBundlerChain((chain, { CHAIN_ID }) => {
          chain.module.rule(CHAIN_ID.RULE.CSS).test(/\.(?:css|styl)$/i)
          if (wgsl_loader) {
            chain.module
              .rule('webc-wgsl')
              .test(/\.wgsl\.js$/)
              .resourceQuery({ not: [/wgsl-raw/] })
              .use('webc-wgsl-loader')
              .loader(wgsl_loader)
          }
          const svg = chain.module.rule(CHAIN_ID.RULE.SVG),
            { SVG_ASSET, SVG_INLINE } = CHAIN_ID.ONE_OF
          svg
            .oneOf('svg-raw')
            .before(SVG_ASSET)
            .resourceQuery(/raw/)
            .type('asset/source')
          for (const id of [SVG_ASSET, SVG_INLINE]) {
            const rule = svg.oneOf(id)
            rule.set('generator', { ...rule.get('generator'), dataUrl: svgUrl })
          }
        })
        api.transform(
          { test: /\.styl$/i, order: 'pre' },
          ({ code, resourcePath }) => stylCompile(code, resourcePath)
        )

        // Compile .pug templates at build time into pure browser DOM patch ESM modules
        api.transform(
          { test: /\.pug$/ },
          ({ code, resourcePath, addDependency, addMissingDependency }) =>
            domCompile(
              code,
              resourcePath,
              dirname(resourcePath),
              undefined,
              undefined,
              pug_dirs,
              addDependency,
              addMissingDependency
            )
        )

        api.transform({ test: /\.js$/ }, async ({ code, resourcePath }) => {
          if (
            resourcePath.includes('/node_modules/') ||
            resourcePath.endsWith('.wgsl.js')
          )
            return code
          const result = await i18nFile(
            code,
            resourcePath,
            root_dir,
            from_lang,
            {
              mode: is_prod ? MODE_PROD : MODE_DEV,
              manifest,
              demo_manifest,
              ext_map
            }
          )
          return result ?? code
        })

        if (!is_prod) devI18n(api, root_dir, from_lang, onI18n)
      }
    }
  },
  devServer = (cwd, port, host) => ({
    port,
    host,
    printUrls: false,
    publicDir: [{ name: resolve(cwd, 'public') }]
  }),
  rsbuildConf = ({
    cwd = process.cwd(),
    entry,
    html_template,
    out_dir = 'dist',
    asset_prefix,
    clean_dist,
    flat_hash = false,
    single_bundle = false,
    imports = {},
    flat_ext_li = null,
    from_lang = DEFAULT_FROM,
    ext_dir,
    is_prod = false,
    manifest = {},
    demo_manifest = {},
    define = {},
    disable_html = false,
    pug_dirs = [],
    onI18n,
    extra_plugins = [],
    extra_alias = {}
  }) => {
    const { alias: rt_alias } = runtimeMapBuild(),
      alias = {
        ...rt_alias,
        ...extra_alias
      },
      [js_ext, css_ext, font_ext, svg_ext, img_ext] = flat_ext_li || [
        '.js',
        '.css',
        '.woff2',
        '.svg',
        '.png'
      ],
      output = {
        distPath: flat_hash
          ? {
              root: resolve(cwd, out_dir),
              js: '',
              jsAsync: '',
              css: '',
              cssAsync: '',
              font: '',
              image: '',
              media: '',
              svg: ''
            }
          : {
              root: resolve(cwd, out_dir)
            },
        ...(flat_hash && {
          filename: {
            js: '[contenthash:12]' + js_ext,
            css: '[contenthash:12]' + css_ext,
            font: '[contenthash:12]' + font_ext,
            svg: '[contenthash:12]' + svg_ext,
            image: '[contenthash:12]' + img_ext
          },
          legalComments: 'none'
        }),
        cleanDistPath: clean_dist ?? is_prod,
        ...(asset_prefix !== undefined && { assetPrefix: asset_prefix })
      },
      environment = {
        source: { entry, define },
        resolve: { alias },
        output
      },
      // Skip i18n asset trees in watch mode, including nested `i18n/` dirs.
      // Keep Rspack's default `.git`/`node_modules` ignores since `ignored` replaces them.
      watch_options = {
        ignored: /[\\/](?:\.git|node_modules|i18n)(?:[\\/]|$)/
      }

    const spec_li = Object.keys(imports),
      rspack = { watchOptions: watch_options }
    if (single_bundle) {
      rspack.output = { asyncChunks: false }
      output.injectStyles = true
      output.dataUriLimit = Number.MAX_SAFE_INTEGER
      environment.performance = { chunkSplit: { strategy: 'all-in-one' } }
    }
    // Cross-origin chunks must be readable by the site's service worker.
    else if (is_prod && asset_prefix)
      rspack.output = { crossOriginLoading: 'anonymous' }
    if (spec_li.length) {
      rspack.externalsType = 'import'
      rspack.externals = [
        ({ request }, done) => {
          const match = spec_li.some((name) =>
            name.endsWith('/') ? request.startsWith(name) : request === name
          )
          if (match) return done(null, request)
          done()
        }
      ]
    }
    if (disable_html) environment.tools = { htmlPlugin: false }
    else if (html_template) environment.html = { template: html_template }

    return {
      root: cwd,
      mode: is_prod ? 'production' : 'development',
      plugins: [
        pluginWebc({
          cwd,
          from_lang,
          ext_dir,
          is_prod,
          manifest,
          demo_manifest,
          pug_dirs,
          onI18n
        }),
        ...extra_plugins
      ],
      tools: { rspack },
      environments: { web: environment }
    }
  }

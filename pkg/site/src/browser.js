import { join } from 'node:path'
import { createRsbuild, rspack } from '@rsbuild/core'
import { rsbuildConf } from '@webc.site/rsbuild'
import {
  ASSET_CSS,
  ASSET_FONT,
  ASSET_JS,
  ASSET_PNG,
  ASSET_SVG,
  bundleExt
} from './asset.js'

const DATA = 'WEBC_DATA',
  FLAT_KIND_LI = [ASSET_JS, ASSET_CSS, ASSET_FONT, ASSET_SVG, ASSET_PNG]

export const entryFiles = (compilation, prefix = '') => {
  const js_li = [],
    css_li = []
  for (const name of compilation.entrypoints.get('app').getFiles()) {
    if (name.endsWith('.js')) js_li.push(prefix + name)
    else if (name.endsWith('.css')) css_li.push(prefix + name)
  }
  return [js_li, css_li]
}

// Keep generated entries and intermediate chunks private to this compilation.
export default async (
  conf,
  dir,
  entry,
  source,
  manifest,
  demo_manifest,
  suffix
) => {
  let initial
  const app = conf.mode === 'app',
    bundle = new Map(),
    config = rsbuildConf({
      ...entry,
      out_dir: join(dir, 'bundle'),
      clean_dist: false,
      flat_hash: true,
      single_bundle: app,
      imports: conf.imports,
      flat_ext_li: app
        ? null
        : FLAT_KIND_LI.map((kind) => bundleExt(kind, suffix)),
      asset_prefix: conf.cdn_prefix,
      is_prod: true,
      manifest,
      demo_manifest
    })
  // Bind offline data when writing the final script. Rspack only compiles code.
  if (app)
    config.tools.rspack.externals = { '@webc.site/inline': 'var ' + DATA }
  config.server = { publicDir: false }
  config.tools.rspack.plugins = [
    new rspack.experiments.VirtualModulesPlugin(source),
    {
      apply(compiler) {
        compiler.hooks.shouldEmit.tap('WebcSite', (compilation) => {
          if (!app) initial = entryFiles(compilation)
          for (const { name, source } of compilation.getAssets())
            bundle.set(name, source.buffer())
          return false
        })
      }
    }
  ]
  const rsbuild = await createRsbuild({ rsbuildConfig: config })
  await rsbuild.build()
  return [bundle, initial]
}

// Keep the data lexical and outside the optimizer, including for file:// launches.
export const appScript = (files, data_li) => {
  const [name] = files.keys()
  if (files.size !== 1 || !name.endsWith('.js'))
    throw Error(
      'Unexpected offline bundle files: ' + [...files.keys()].join(', ')
    )
  return Buffer.concat([
    Buffer.from('((' + DATA + ')=>{'),
    files.get(name),
    Buffer.from('\n})([' + data_li.join(',') + '])')
  ])
}

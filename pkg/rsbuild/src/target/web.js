import { join, resolve } from 'node:path'

// Build Rsbuild plugin and environment config for Web target
export default ({
  cwd,
  entry,
  define,
  html_template,
  out_dir,
  dist_root,
  asset_prefix,
  clean_dist,
  disable_html = false,
  emit_manifest = false,
  is_prod,
  ws_pkg_root,
  alias
}) => {
  const web_src = join(ws_pkg_root, 'web', 'src'),
    web_alias = {
      '@webc.site/web': join(web_src, 'dom.js'),
      '@webc.site/web/clip.js': join(web_src, 'clip.js'),
      '@webc.site/web/css.js': join(web_src, 'css.js'),
      '@webc.site/web/scroll.js': join(web_src, 'scroll.js'),
      ...alias
    },
    output = {
      distPath: {
        root: dist_root ? resolve(cwd, dist_root) : resolve(cwd, out_dir, 'web')
      },
      cleanDistPath: clean_dist ?? is_prod,
      ...(emit_manifest && { manifest: true }),
      ...(asset_prefix !== undefined && { assetPrefix: asset_prefix })
    },
    environment = {
      source: { entry, define },
      resolve: { alias: web_alias },
      output
    }

  if (disable_html) environment.tools = { htmlPlugin: false }
  else if (html_template) environment.html = { template: html_template }

  return {
    plugins: [],
    environment
  }
}

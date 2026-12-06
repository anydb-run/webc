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
      ...(asset_prefix !== undefined && { assetPrefix: asset_prefix })
    }

  return {
    plugins: [],
    environment: {
      source: { entry, define },
      html: html_template ? { template: html_template } : undefined,
      resolve: { alias: web_alias },
      output
    }
  }
}

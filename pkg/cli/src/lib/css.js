import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import read from '@1-/read'
import { ERR_CLI } from '../const.js'

const URL_RE = /url\(\s*['"]?([^'")]+?)['"]?\s*\)/g,
  SVG_RE = /url\(\s*['"]?([^'")]+?\.svg)(#[^'")]*)?['"]?\s*\)/g,
  ESC_CHAR_LI = [...`%#<>,'`],
  HASH_LEN = 12,
  buildOne = async (code, loader, entry_path, plugins = []) => {
    const res = await Bun.build({
      entrypoints: [entry_path],
      format: 'esm',
      minify: true,
      plugins: [
        ...plugins,
        {
          name: 'webc:mem',
          setup(build) {
            build.onResolve({ filter: /.*/ }, ({ path }) =>
              path === entry_path ? { path, namespace: 'webc-mem' } : null
            )
            build.onLoad({ filter: /.*/, namespace: 'webc-mem' }, () => ({
              contents: code,
              loader
            }))
          }
        }
      ]
    })
    if (!res.success || res.outputs.length === 0) {
      throw [ERR_CLI, res.logs?.[0]?.message || 'minify failed: ' + entry_path]
    }
    return res.outputs[0].text()
  }

// Compute 12-char base64url SHA-256 digest
export const sha12 = (input) =>
    createHash('sha256').update(input).digest('base64url').slice(0, HASH_LEN),
  // Encode inline SVG string into minimal data URI
  svgEncode = (svg) =>
    'data:image/svg+xml,' +
    ESC_CHAR_LI.reduce(
      (acc, ch) => acc.replaceAll(ch, encodeURIComponent(ch)),
      svg.replaceAll('"', "'").replace(/\s+/g, ' ').trim()
    ),
  // Scan deduplicated relative url(...) asset paths inside CSS
  cssUrlScan = (css) => {
    const out_set = new Set()
    for (const match of css.matchAll(URL_RE)) {
      const raw = match[1].split('#')[0].split('?')[0]
      if (raw.startsWith('.')) out_set.add(raw)
    }
    return [...out_set]
  },
  // Replace relative SVG urls with CSS variables and populate deduplicated svg_map
  cssSvgExtract = async (css, css_dir, svg_map) => {
    let out = css
    const hash_set = new Set()
    for (const match of [...css.matchAll(SVG_RE)]) {
      const [full, svg_rel, fragment = ''] = match
      if (!svg_rel.startsWith('.')) continue
      const abs = resolve(css_dir, svg_rel)
      if (!existsSync(abs)) continue
      const svg_raw = await read(abs),
        hash = sha12(svg_raw),
        var_suffix = fragment ? '_' + fragment.slice(1) : '',
        var_name = '--w_' + hash + var_suffix,
        encoded = svgEncode(svg_raw)

      out = out.replaceAll(full, 'var(' + var_name + ')')
      hash_set.add(hash)
      let def_set = svg_map.get(hash)
      if (!def_set) {
        def_set = new Set()
        svg_map.set(hash, def_set)
      }
      def_set.add(':root{' + var_name + ':url("' + encoded + fragment + '")}')
    }
    return [out, hash_set]
  },
  // Minify standalone CSS while keeping whitespace before cursor hotspot numbers
  cssMinify = async (css) =>
    (await buildOne(css, 'css', '/virtual/_.css'))
      .replace(/\)(?=\d)/g, ') ')
      .trim(),
  // Minify ESM JS while keeping relative imports external
  jsMinify = (code, entry_path = '/virtual/_.js') =>
    buildOne(code, 'js', entry_path, [
      {
        name: 'webc:ext-rel',
        setup(build) {
          build.onResolve({ filter: /^\./ }, ({ path }) => ({
            path,
            external: true
          }))
        }
      }
    ])

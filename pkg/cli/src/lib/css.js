import { join } from 'node:path'
import svgDataUrl from '@webc.site/compile/svgDataUrl.js'
import { isScopedExt } from './pkgDep.js'

const URL_RE =
    /\/\*[^]*?\*\/|\burl\(\s*(?:"([^"]+)"|'([^']+)'|([^\s)]+))\s*\)/gi,
  // Ignore strings and escaped parentheses inside minified data URLs.
  HOTSPOT_RE = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\\.|(\))(?=\d)/g,
  localUrls = function* (css) {
    for (const match of css.matchAll(URL_RE)) {
      const raw = match[1] ?? match[2] ?? match[3]
      if (!raw?.startsWith('.')) continue
      const index = raw.indexOf('#')
      yield [match, raw.split(/[?#]/, 1)[0], index < 0 ? '' : raw.slice(index)]
    }
  },
  cssBuild = async (code) => {
    const { outputs } = await Bun.build({
      entrypoints: ['_.css'],
      files: { '_.css': code },
      target: 'bun',
      minify: true
    })
    return outputs[0].text()
  }

// Scan deduplicated relative url(...) asset paths inside CSS
export const cssUrlScan = (css) => {
    const paths = new Set()
    for (const [, path] of localUrls(css)) paths.add(path)
    return [...paths]
  },
  // Share one encoding across references, including distinct sprite fragments.
  cssSvgInline = (css, dir, source) => {
    const files = new Map(),
      parts = []
    let start = 0
    for (const [match, path, fragment] of localUrls(css)) {
      if (!path.endsWith('.svg')) continue
      const abs = join(dir, path)
      if (!files.has(abs))
        files.set(abs, svgDataUrl(source.get(abs).toString()))
      parts.push(
        css.slice(start, match.index),
        'url("' + files.get(abs) + fragment.replaceAll('"', '%22') + '")'
      )
      start = match.index + match[0].length
    }
    parts.push(css.slice(start))
    return parts.join('')
  },
  // Bun's browser target expands CSS nesting and duplicates inline SVGs.
  // Standalone CSS needs minification only. Keep JS on the browser target.
  cssMinify = async (css) =>
    (await cssBuild(css))
      .replace(HOTSPOT_RE, (part, end) => (end ? ') ' : part))
      .trim(),
  // Minify ESM JS while keeping relative imports and external scoped packages intact
  jsMinify = (files) =>
    Bun.build({
      root: process.cwd(),
      entrypoints: Object.keys(files),
      files,
      naming: '[dir]/[name].[ext]',
      target: 'browser',
      format: 'esm',
      minify: true,
      emitDCEAnnotations: true,
      plugins: [
        {
          name: 'webc:ext-rel',
          setup: (build) => {
            build.onResolve({ filter: /^\./ }, ({ path }) => ({
              path,
              external: true
            }))
            build.onResolve({ filter: /^@[^/]+\// }, ({ path }) =>
              isScopedExt(path) ? { path, external: true } : null
            )
          }
        }
      ]
    })

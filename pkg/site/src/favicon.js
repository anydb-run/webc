import { createHash } from 'node:crypto'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync
} from 'node:fs'
import { join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import read from '@1-/read'
import write from '@3-/write'
import { FAVICON_VER } from './const.js'
import { icoBuild } from './ico.js'

const HASH_FILE = '.favicon.hash',
  OUT_FILES = [
    'favicon.svg',
    'favicon.ico',
    'favicon-96x96.png',
    'apple-touch-icon.png',
    'web-app-manifest-192x192.png',
    'web-app-manifest-512x512.png',
    'site.webmanifest'
  ],
  DEFAULT_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0071e3"/><path d="M18 22l7 20 7-14 7 14 7-20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  renderPng = (svg_str, width) =>
    Buffer.from(
      new Resvg(svg_str, {
        fitTo: { mode: 'width', value: width },
        font: { loadSystemFonts: false }
      })
        .render()
        .asPng()
    ),
  wrapPaddedSvg = (inner_svg, size, bg, pad) => {
    const inner_size = Math.max(16, size - pad * 2),
      clean = inner_svg.replace(/<\?xml[\s\S]*?\?>/gi, '').trim(),
      has_vb = /viewBox\s*=\s*["']([^"']+)["']/i.exec(clean),
      vb = has_vb ? has_vb[1] : '0 0 64 64',
      body_start = clean.indexOf('>')
    if (body_start === -1) return inner_svg
    const inner_body = clean.slice(body_start + 1).replace(/<\/svg>\s*$/i, '')
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
      size +
      '" height="' +
      size +
      '" viewBox="0 0 ' +
      size +
      ' ' +
      size +
      '">' +
      (bg
        ? '<rect width="' + size + '" height="' + size + '" fill="' + bg + '"/>'
        : '') +
      '<svg x="' +
      pad +
      '" y="' +
      pad +
      '" width="' +
      inner_size +
      '" height="' +
      inner_size +
      '" viewBox="' +
      vb +
      '">' +
      inner_body +
      '</svg></svg>'
    )
  }

// Sync RealFavicon assets in public/ from SVG logo when source hash or options change
export const faviconSync = async (conf) => {
    const { public_dir, favicon } = conf
    mkdirSync(public_dir, { recursive: true })
    if (!existsSync(favicon.src)) write(favicon.src, DEFAULT_SVG)

    const svg_buf = readFileSync(favicon.src),
      svg_str = svg_buf.toString('utf8'),
      hash_input = JSON.stringify({
        ver: FAVICON_VER,
        bg: favicon.bg,
        pad: favicon.pad,
        name: favicon.name,
        short_name: favicon.short_name,
        theme: favicon.theme,
        svg: createHash('sha256').update(svg_buf).digest('hex')
      }),
      digest = createHash('sha256')
        .update(hash_input)
        .digest('hex')
        .slice(0, 16),
      hash_path = join(public_dir, HASH_FILE)

    if (
      existsSync(hash_path) &&
      (await read(hash_path)).trim() === digest &&
      OUT_FILES.every((f) => existsSync(join(public_dir, f)))
    ) {
      return { generated: false, hash: digest, dir: public_dir }
    }

    copyFileSync(favicon.src, join(public_dir, 'favicon.svg'))
    writeFileSync(
      join(public_dir, 'favicon.ico'),
      icoBuild(
        [16, 32, 48].map((size) => ({ size, buf: renderPng(svg_str, size) }))
      )
    )
    writeFileSync(join(public_dir, 'favicon-96x96.png'), renderPng(svg_str, 96))

    const apple_svg = wrapPaddedSvg(
      svg_str,
      180,
      favicon.bg,
      Math.max(0, Math.round((favicon.pad / 64) * 180))
    )
    writeFileSync(
      join(public_dir, 'apple-touch-icon.png'),
      renderPng(apple_svg, 180)
    )
    writeFileSync(
      join(public_dir, 'web-app-manifest-192x192.png'),
      renderPng(svg_str, 192)
    )
    writeFileSync(
      join(public_dir, 'web-app-manifest-512x512.png'),
      renderPng(svg_str, 512)
    )

    write(
      join(public_dir, 'site.webmanifest'),
      JSON.stringify(
        {
          name: favicon.name,
          short_name: favicon.short_name,
          icons: [
            {
              src: '/web-app-manifest-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'maskable'
            },
            {
              src: '/web-app-manifest-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable'
            }
          ],
          theme_color: favicon.theme,
          background_color: favicon.bg,
          display: 'standalone'
        },
        null,
        2
      ) + '\n'
    )
    write(hash_path, digest + '\n')
    return { generated: true, hash: digest, dir: public_dir }
  },
  // Return HTML <head> link/meta markup for generated RealFavicon files
  faviconHeadHtml = (conf) => {
    const title = String(
        conf.favicon?.short_name || conf.name || 'WebC'
      ).replaceAll('"', '&quot;'),
      theme = String(conf.favicon?.theme || '#0071e3').replaceAll('"', '&quot;')
    return (
      '<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96">' +
      '<link rel="icon" type="image/svg+xml" href="/favicon.svg">' +
      '<link rel="shortcut icon" href="/favicon.ico">' +
      '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">' +
      '<meta name="apple-mobile-web-app-title" content="' +
      title +
      '">' +
      '<meta name="theme-color" content="' +
      theme +
      '">' +
      '<link rel="manifest" href="/site.webmanifest">'
    )
  }

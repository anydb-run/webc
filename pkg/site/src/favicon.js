import { existsSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import read from '@1-/read'
import write from '@3-/write'
import { sha } from '@webc.site/compile/fs.js'
import { FAVICON_VER } from './const.js'
import { icoBuild } from './ico.js'
import { xmlEsc } from './url.js'

const SVG_DIR = join(import.meta.dirname, 'svg'),
  // An 18-unit half-square fits inside the 25.6-unit maskable safe radius.
  MASK_PAD = 14,
  APP_ICONS = ['any', 'maskable'].flatMap((purpose) =>
    [192, 512].map((size) => {
      const sizes = size + 'x' + size,
        prefix = purpose === 'any' ? 'web-app-manifest-' : 'maskable-'
      return [
        size,
        {
          src: '/' + prefix + sizes + '.png',
          sizes,
          type: 'image/png',
          purpose
        }
      ]
    })
  ),
  OUT_FILES = [
    'favicon.svg',
    'favicon.ico',
    'favicon-96x96.png',
    'apple-touch-icon.png',
    ...APP_ICONS.map(([, icon]) => icon.src.slice(1)),
    'site.webmanifest'
  ],
  complete = (dir) => OUT_FILES.every((file) => existsSync(join(dir, file))),
  renderPng = (svg, width) =>
    new Resvg(svg, {
      fitTo: { mode: 'width', value: width },
      font: { loadSystemFonts: false }
    })
      .render()
      .asPng(),
  paddedIcon = (template, pad) =>
    template
      .replaceAll('$pad', String(pad))
      .replaceAll('$size', String(64 - 2 * pad)),
  iconBuild = (svg, template, { bg, pad }) => {
    const base = template
        .replace('$bg', xmlEsc(bg))
        .replace('$logo', Buffer.from(svg).toString('base64')),
      apple = paddedIcon(base, pad),
      mask = paddedIcon(base, Math.max(MASK_PAD, pad)),
      ico = icoBuild(
        [16, 32, 48].map((size) => ({ size, buf: renderPng(svg, size) }))
      )
    return [
      ['favicon.ico', ico],
      ['favicon-96x96.png', renderPng(svg, 96)],
      ['apple-touch-icon.png', renderPng(apple, 180)],
      ...APP_ICONS.map(([size, { src, purpose }]) => [
        src.slice(1),
        renderPng(purpose === 'any' ? svg : mask, size)
      ])
    ]
  },
  manifest = ({ name, short_name, theme, bg }) =>
    JSON.stringify(
      {
        name,
        short_name,
        icons: APP_ICONS.map(([, icon]) => icon),
        theme_color: theme,
        background_color: bg,
        display: 'standalone'
      },
      null,
      2
    ) + '\n'

export const faviconSync = async ({ public_dir, favicon }, cache_dir) => {
  const { src, ...options } = favicon
  if (!existsSync(src)) write(src, await read(join(SVG_DIR, 'favicon.svg')))

  const source = await read(src),
    template = await read(join(SVG_DIR, 'icon.svg')),
    digest = sha(
      JSON.stringify([FAVICON_VER, options, source, template]),
      16,
      'hex'
    ),
    hash_path = join(cache_dir, 'favicon.hash')

  if (
    existsSync(hash_path) &&
    (await read(hash_path)).trim() === digest &&
    complete(public_dir)
  )
    return false

  const images = iconBuild(source, template, options)
  write(join(public_dir, 'favicon.svg'), source)
  await Promise.all(
    images.map(([file, buf]) => writeFile(join(public_dir, file), buf))
  )
  write(join(public_dir, 'site.webmanifest'), manifest(options))
  write(hash_path, digest + '\n')
  return true
}

export const faviconFiles = async (
  { public_dir, favicon: { src, ...options } },
  missing_only = false
) => {
  if (missing_only && complete(public_dir)) return []
  const source = await read(
      existsSync(src) ? src : join(SVG_DIR, 'favicon.svg')
    ),
    template = await read(join(SVG_DIR, 'icon.svg'))
  return [
    ['favicon.svg', source],
    ...iconBuild(source, template, options),
    ['site.webmanifest', manifest(options)]
  ]
}

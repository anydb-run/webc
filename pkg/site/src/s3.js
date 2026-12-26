import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { extname, relative } from 'node:path'
import { rspack } from '@rsbuild/core'
import { walkFiles } from '@webc.site/compile/scan.js'
import { posNorm } from '@webc.site/compile/fs.js'
import { ASSET_MIME_LI } from './asset.js'
import { BOOT_KEY, MIME_MAP } from './const.js'
import { faviconFiles } from './favicon.js'
import { robotsText, workerBuild } from './public.js'
import { hrefOf, slashRedirect } from './url.js'

export const pageKey = (lang, out) =>
    hrefOf(lang, out).slice(1) || 'index.html',
  put = (
    files,
    key,
    data,
    type = MIME_MAP[extname(key)] ||
      Bun.file(key).type ||
      'application/octet-stream'
  ) => {
    key = key.replace(/^\/+/, '')
    if (
      !key ||
      files.has(key) ||
      key.split('/').some((p) => !p || p === '.' || p === '..')
    )
      throw Error('Invalid or duplicate object: ' + key)
    files.set(key, [Buffer.isBuffer(data) ? data : Buffer.from(data), type])
  },
  memoryEmit = (assets, prefix, customEmit) => {
    const save = (buf, kind, key) => {
      const object = key.startsWith(prefix) ? key.slice(prefix.length) : key
      if (/^https?:/.test(object)) throw Error('Asset outside S3 prefix')
      put(assets, object, buf, ASSET_MIME_LI[kind])
      return key
    }
    return customEmit
      ? async (buf, kind, ext, hash) =>
          save(buf, kind, await customEmit(buf, kind, ext, hash))
      : (buf, kind, ext, hash) => save(buf, kind, hash + ext)
  },
  publicFiles = async (conf, files) => {
    const { public_dir, worker_file } = conf,
      icons = await faviconFiles(conf),
      generated = new Set(icons.map(([name]) => name))
    if (existsSync(public_dir))
      for (const path of walkFiles(public_dir)) {
        const key = posNorm(relative(public_dir, path))
        if (path !== worker_file && !generated.has(key))
          put(files, key, await readFile(path))
      }
    for (const [name, data] of icons) put(files, name, data)
    if (!files.has('robots.txt')) put(files, 'robots.txt', robotsText(conf.url))
    if (worker_file) {
      const { outputs } = await workerBuild(worker_file)
      if (outputs.length !== 1) throw Error('Unexpected service worker output')
      put(files, 'S.js', await outputs[0].arrayBuffer())
    }
  },
  // Provide entry modules virtually and collect final assets before disk emission.
  bundleMemory = (config, entries, files) => {
    const tools = config.tools.rspack
    tools.plugins = [
      ...(tools.plugins ?? []),
      new rspack.experiments.VirtualModulesPlugin(Object.fromEntries(entries)),
      {
        apply(compiler) {
          compiler.hooks.shouldEmit.tap('WebcS3', (compilation) => {
            for (const { name, source } of compilation.getAssets())
              files.set(name, source.buffer())
            return false
          })
        }
      }
    ]
  },
  previewMemory = ([assets, pages], prefix, hostname, port) =>
    Bun.serve({
      hostname,
      port,
      fetch(req) {
        const url = new URL(req.url),
          redirect = slashRedirect(url)
        if (redirect) return redirect
        const path = decodeURIComponent(url.pathname),
          key = path.replace(/^\/+/, '') || 'index.html',
          row =
            prefix.startsWith('/') && path.startsWith(prefix)
              ? (assets.get(path.slice(prefix.length)) ?? pages.get(key))
              : pages.get(key),
          [bytes, type] = row ?? pages.get('404.html')
        return new Response(bytes, {
          status: row ? 200 : 404,
          headers: {
            'Content-Type': type,
            ...(key === BOOT_KEY ? { 'Cache-Control': 'no-store' } : {})
          }
        })
      }
    })

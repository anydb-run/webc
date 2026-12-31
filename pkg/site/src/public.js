import { existsSync, watch } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { basename, dirname, join, relative } from 'node:path'
import { fileCopy, posNorm } from '@webc.site/compile/fs.js'
import { put } from './s3.js'
import { faviconFiles, faviconSync } from './favicon.js'
import write from '@3-/write'
import { absUrl } from './url.js'

export const robotsText = (site_url) =>
  'User-agent: *\nAllow: /\n\nSitemap: ' +
  absUrl(site_url, '/sitemap.xml') +
  '\n'

// Create default public/robots.txt only if missing so manual edits remain untouched
export const robotsEnsure = (public_dir, site_url) => {
  const path = join(public_dir, 'robots.txt')
  if (existsSync(path)) return false
  write(path, robotsText(site_url))
  return true
}

export default (conf, cache_dir) => {
  robotsEnsure(conf.public_dir, conf.url)
  return faviconSync(conf, cache_dir)
}

// Copy static files directly on disk. Only memory releases need their bytes.
export const publicFiles = async (conf, pages) => {
  const { public_dir, public_li, worker_file, out_dir } = conf,
    icons = await faviconFiles(conf),
    generated = new Set(icons.map(([name]) => name)),
    destination = (key) => {
      const path = join(out_dir, key)
      if (existsSync(path)) throw Error('Duplicate public path: ' + key)
      return path
    },
    save = pages
      ? put.bind(null, pages)
      : (key, bytes) => write(destination(key), bytes)
  for (const path of public_li) {
    const key = posNorm(relative(public_dir, path))
    if (path === worker_file || generated.has(key)) continue
    if (pages) put(pages, key, await readFile(path))
    else fileCopy(path, destination(key))
  }
  for (const [name, data] of icons) save(name, data)
  if (!public_li.includes(join(public_dir, 'robots.txt')))
    save('robots.txt', robotsText(conf.url))
  if (worker_file) {
    const { outputs } = await Bun.build({
      entrypoints: [worker_file],
      target: 'browser',
      format: 'iife',
      minify: true
    })
    if (outputs.length !== 1) throw Error('Unexpected service worker output')
    save('S.js', Buffer.from(await outputs[0].arrayBuffer()))
  }
}

// Watch the directory so editors can replace the source with an atomic rename.
export const faviconWatch = (conf, cache_dir, reload) => {
  const { src } = conf.favicon,
    name = basename(src),
    refresh = async () => {
      if (!existsSync(src)) return
      try {
        if (await faviconSync(conf, cache_dir)) reload()
      } catch (err) {
        // Keep the last valid icons while a source edit is incomplete.
        console.error(src, err)
      }
    },
    watcher = watch(dirname(src), (_, file) => {
      if (file !== name) return
      clearTimeout(timer)
      timer = setTimeout(refresh, 60)
    })
  // Catch saves between the initial build and the OS starting directory events.
  let timer = setTimeout(refresh, 60)
  watcher.on('close', () => clearTimeout(timer))
  return watcher
}

import { cpSync, existsSync, watch } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { faviconSync } from './favicon.js'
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

export const workerBuild = (file, outdir) =>
    Bun.build({
      entrypoints: [file],
      outdir,
      target: 'browser',
      format: 'iife',
      minify: true
    }),
  publicCopy = async ({ public_dir, out_dir, worker_file }) => {
    cpSync(public_dir, out_dir, {
      recursive: true,
      filter: (src) => src !== worker_file
    })
    if (worker_file) await workerBuild(worker_file, out_dir)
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

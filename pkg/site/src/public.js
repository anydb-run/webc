import { cpSync, existsSync, watch } from 'node:fs'
import { basename, dirname } from 'node:path'
import { faviconSync } from './favicon.js'
import { robotsEnsure } from './sitemap.js'

export default (conf, cache_dir) => {
  robotsEnsure(conf.public_dir, conf.url)
  return faviconSync(conf, cache_dir)
}

export const publicCopy = async ({ public_dir, out_dir, worker_file }) => {
  cpSync(public_dir, out_dir, {
    recursive: true,
    filter: (src) => src !== worker_file
  })
  if (worker_file) {
    await Bun.build({
      entrypoints: [worker_file],
      outdir: out_dir,
      target: 'browser',
      format: 'iife',
      minify: true
    })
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

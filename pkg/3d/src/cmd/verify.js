import { meshCheck } from '../mesh.js'
import { browserSession } from '../driver/_.js'
import { isHttpUrl } from '../const.js'
import { basename, join, resolve } from 'node:path'
import { existsSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import write from '@3-/write'
import audit from './audit.js'
import check from './check.js'
import bench from './bench.js'
import shot from './shot.js'

// Safari supports one automation session at a time. Keep artifacts on failure.
export default async (target, dir_li, opt = {}) => {
  if (isHttpUrl(target))
    throw Error(
      'verify requires a local build directory to capture early GPU errors. Use audit for live URLs.'
    )
  const standalone = existsSync(resolve(target, 'bench.js'))
  if (standalone) dir_li = [target, ...dir_li]
  if (!dir_li.length) throw Error('Specify at least one asset')
  const out = opt.out
      ? resolve(opt.out)
      : mkdtempSync(join(tmpdir(), 'webc-3d-')),
    browser = opt.browser || 'both',
    asset_browser =
      browser === 'chrome'
        ? 'chrome'
        : browser === 'safari'
          ? 'safari'
          : 'webkit',
    channel =
      browser === 'safari'
        ? 'safari:' + (process.env.WEBC_SAFARI_DRIVER || 'safari')
        : browser,
    shader_li = [],
    asset_li = []
  const report = { ok: false, channel, out, asset_li }
  try {
    await using session = browserSession()
    for (const dir of dir_li) {
      const { default: spec } = await import(resolve(dir, 'bench.js'))
      if (!spec.shader) throw Error('Missing bench shader: ' + dir)
      if (spec.mesh) (report.mesh ??= []).push({ dir, ...meshCheck(spec) })
      shader_li.push(resolve(dir, spec.shader))
    }
    const shader = await check(shader_li, { browser, session })
    report.shader = shader
    let ok = shader.every((item) => !item.errors.length)
    if (ok) {
      for (const [i, dir] of dir_li.entries()) {
        const folder = join(out, i + '-' + basename(dir)),
          perf = await bench(dir, {
            browser: asset_browser,
            session,
            out: join(folder, 'bench.json')
          }),
          errors = perf.profiles.flatMap((item) => item.errors),
          frames = await shot(dir, {
            browser: asset_browser,
            session,
            out: folder
          })
        if (errors.length || !frames.count) ok = false
        asset_li.push({ dir, folder, errors, frames: frames.count })
      }
    }
    const pages =
      standalone || !ok
        ? []
        : await audit(target, {
            ...opt,
            session,
            browser,
            out: join(out, 'page')
          })
    report.pages = pages
    report.ok = ok && pages.every((item) => item.ok)
    return report
  } catch (err) {
    report.ok = false
    report.error = err.message
    throw err
  } finally {
    write(join(out, 'report.json'), JSON.stringify(report, null, 2) + '\n')
  }
}

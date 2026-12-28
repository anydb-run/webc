import { mkdir, writeFile } from 'node:fs/promises'
import { checkInk, checkStageInk } from '../audit/ink.js'
import { pngDecode } from '../pngDiff.js'
import { join, resolve } from 'node:path'
import { browserList, browserSession } from '../driver/_.js'
import {
  DEFAULT_COLD,
  DEFAULT_PATHS,
  DEFAULT_VIEWPORTS,
  DEFAULT_WAIT,
  isHttpUrl
} from '../const.js'
import { INSPECT, WAIT, titleWait } from '../audit/probe.js'
import result from '../audit/result.js'
import staticServe from '../audit/serve.js'

const listParse = (val, fallback) =>
    String(val || fallback)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  viewportParse = (spec) => {
    const [w, h] = spec.toLowerCase().split('x').map(Number)
    if (!/^[1-9]\d*x[1-9]\d*$/i.test(spec) || !Number.isSafeInteger(w * h))
      throw new Error('Invalid viewport: ' + spec)
    return [w, h]
  },
  auditBrowser = async (base_url, browser, opt, local) => {
    const path_li = listParse(opt.paths, DEFAULT_PATHS),
      view_li = listParse(opt.viewports, DEFAULT_VIEWPORTS).map(viewportParse),
      wait_ms = opt.wait ?? DEFAULT_WAIT,
      cold = Math.max(1, opt.cold ?? DEFAULT_COLD),
      out_dir = opt.out ? resolve(opt.out) : '',
      row_li = []
    if (
      !path_li.length ||
      !view_li.length ||
      !Number.isInteger(cold) ||
      !(wait_ms >= 0)
    )
      throw Error('Invalid audit arguments')
    if (out_dir) await mkdir(out_dir, { recursive: true })
    await using local_session = opt.session ? null : browserSession()
    const [evalAsync, capturePng, , , [goto, resize]] = await (
      opt.session ?? local_session
    ).page(base_url + path_li[0], browser, view_li[0])
    for (const [w, h] of view_li) {
      await resize(w, h)
      for (const p of path_li) {
        for (let round = 1; round <= cold; ++round) {
          const sep = p.includes('?') ? '&' : '?',
            url = base_url + p + sep + '_audit=' + browser + round + w
          await goto(url)
          const ready_ms = await evalAsync(WAIT)
          await Bun.sleep(wait_ms)
          const snap = await evalAsync(INSPECT),
            row = {
              browser,
              viewport: w + 'x' + h,
              round,
              ready_ms,
              ...result(snap, w, h, local)
            }
          const need_stage_ink =
            row.ok && !row.is_hero && row.gpu_stages?.length
          let shot_png
          if (out_dir || need_stage_ink) shot_png = await capturePng()
          if (out_dir) {
            const slug =
                p.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'root',
              file = join(out_dir, `${browser}-${w}x${h}-${slug}-r${round}.png`)
            await writeFile(file, shot_png)
            row.shot = file
          }
          if (need_stage_ink) checkStageInk(row, pngDecode(shot_png))
          if (row.ok && row.word_ready) {
            const settled = await titleWait(evalAsync),
              end = result(await evalAsync(INSPECT), w, h, local),
              png = await capturePng()
            checkInk(end, pngDecode(png))
            row.end = end
            row.settled = settled && end.ok
            if (!settled) row.errors.push('Title did not settle')
            if (!end.ok) row.errors.push(...end.errors)
            row.ok = !row.errors.length
            if (row.shot) {
              row.final = row.shot.slice(0, -4) + '-final.png'
              await writeFile(row.final, png)
            }
          }
          row_li.push(row)
        }
      }
    }
    return row_li
  }

// Audit real built or live pages across Chrome, offscreen WebKit, and/or Safari for WebGPU errors, Ready state, overflow, and Hero spacing.
export default async (target, opt = {}) => {
  const is_url = isHttpUrl(target)
  using srv = is_url ? null : staticServe(target)
  const base_url = srv ? srv.url : target.replace(/\/+$/, ''),
    browser_li = browserList(opt.browser, 'chrome'),
    out_li = []
  for (const browser of browser_li) {
    out_li.push(...(await auditBrowser(base_url, browser, opt, !is_url)))
  }
  return out_li
}

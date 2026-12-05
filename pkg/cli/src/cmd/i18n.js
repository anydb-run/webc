import { join, resolve } from 'node:path'
import write from '@3-/write'
import { compileNt } from '@webc.site/compile/nt.js'
import s3Upload from '../s3.js'
import tranCmd from './tran.js'
import {
  DEFAULT_FROM,
  DEFAULT_OUT,
  DEFAULT_SUFFIX,
  DEFAULT_UI_DIR
} from '../const.js'

const TARGET_ALL = 'all',
  TARGET_WEB = 'web',
  TARGET_LYNX = 'lynx',
  targetListOf = (target) =>
    target === TARGET_ALL ? [TARGET_WEB, TARGET_LYNX] : [target]

export default async ({
  dir_li = [DEFAULT_UI_DIR],
  cwd = process.cwd(),
  from_lang = DEFAULT_FROM,
  target = TARGET_WEB,
  mode = 'prod',
  suffix = DEFAULT_SUFFIX,
  out = join(DEFAULT_OUT, 'i18n'),
  s3 = false,
  tran = false,
  api,
  to_li = [],
  include_demo = false
}) => {
  if (tran) {
    await tranCmd({ cwd, dir_li, from_lang, to_li, api })
  }
  const target_li = targetListOf(target),
    out_root = resolve(cwd, out),
    summary = {}

  for (const tgt of target_li) {
    const res = await compileNt({
        dir_li,
        cwd,
        from_lang,
        target: tgt,
        mode,
        suffix,
        include_demo
      }),
      lang_map = {}

    if (s3) {
      const ext = tgt === TARGET_LYNX ? 'json' : 'js'
      for (const asset of res.asset_li) {
        lang_map[asset.lang] = await s3Upload(asset.code, ext, suffix)
      }
    } else {
      const tgt_dir = join(out_root, tgt)
      for (const asset of res.asset_li) {
        write(join(tgt_dir, asset.filename), asset.code)
        if (mode === 'prod') lang_map[asset.lang] = asset.filename
      }
      write(
        join(tgt_dir, 'manifest.json'),
        JSON.stringify({ manifest: res.manifest, lang_map }, null, 2)
      )
    }

    summary[tgt] = {
      manifest: res.manifest,
      lang_map,
      asset_li: res.asset_li,
      diag_li: res.diag_li
    }
  }

  return summary
}

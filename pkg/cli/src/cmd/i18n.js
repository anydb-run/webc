import { join, resolve } from 'node:path'
import write from '@3-/write'
import { MODE_PROD } from '@webc.site/compile/const.js'
import { compileNt } from '@webc.site/compile/nt.js'
import s3Upload from '../s3.js'
import tranCmd from './tran.js'
import {
  DEFAULT_FROM,
  DEFAULT_OUT,
  DEFAULT_SUFFIX,
  DEFAULT_UI_DIR
} from '../const.js'

export default async ({
  dir_li = [DEFAULT_UI_DIR],
  cwd = process.cwd(),
  from_lang = DEFAULT_FROM,
  mode = MODE_PROD,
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

  const out_root = resolve(cwd, out),
    res = await compileNt({
      dir_li,
      cwd,
      from_lang,
      mode,
      suffix,
      include_demo
    }),
    lang_map = {}

  if (s3) {
    for (const asset of res.asset_li) {
      const url = await s3Upload(asset.code, 'js', suffix)
      lang_map[mode === MODE_PROD ? asset.lang : asset.filename] = url
    }
  } else {
    for (const asset of res.asset_li) {
      write(join(out_root, asset.filename), asset.code)
      if (mode === MODE_PROD) lang_map[asset.lang] = asset.filename
    }
    write(
      join(out_root, 'manifest.json'),
      JSON.stringify({ manifest: res.manifest, lang_map }, null, 2)
    )
  }

  return {
    manifest: res.manifest,
    lang_map,
    asset_li: res.asset_li,
    diag_li: res.diag_li
  }
}

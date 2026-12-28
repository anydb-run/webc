import { basename, dirname, join, relative, resolve, sep } from 'node:path'
import write from '@3-/write'
import { siteInputs, uiRoots } from '@webc.site/site/conf.js'
import { componentGuide, publication } from '@webc.site/site/component.js'
import { ancestorDirs, isPathIn, realDir } from '@webc.site/compile/fs.js'
import outputStage from '@webc.site/compile/output.js'
import { MODE_DEV, MODE_PROD } from '@webc.site/compile/const.js'
import { compileNt } from '@webc.site/compile/nt.js'
import s3Upload from '../s3.js'
import tranCmd from './tran.js'
import { DEFAULT_UI_DIR } from '@webc.site/site/const.js'
import { DEFAULT_SITE_DIR, DEFAULT_OUT, DEFAULT_SUFFIX } from '../const.js'

export default async ({
  dir_li = [DEFAULT_UI_DIR],
  cwd = process.cwd(),
  from_lang: override,
  mode = MODE_PROD,
  suffix = DEFAULT_SUFFIX,
  out = join(mode === MODE_DEV ? '.cache' : DEFAULT_OUT, 'i18n'),
  s3 = false,
  tran = false,
  api,
  to_li = [],
  include_demo = false
}) => {
  if (s3 && mode === MODE_DEV)
    throw Error('Development dictionaries cannot be uploaded')
  const base = realDir(cwd),
    [, ext, from] = siteInputs(join(base, DEFAULT_SITE_DIR)),
    from_lang = override ?? from,
    paths = dir_li.map((dir) => resolve(base, dir)),
    demos =
      include_demo ||
      paths.some((path) => relative(base, path).split(sep).includes('demo')),
    roots = uiRoots(base, DEFAULT_UI_DIR, ext)
  for (const path of paths)
    if (!isPathIn(base, path))
      throw Error('Dictionary path outside project: ' + path)
  let accept
  if (mode !== MODE_DEV) {
    const root_li = [roots.ui_root, roots.ext_root].filter((root) =>
        paths.some((path) => isPathIn(path, root) || isPathIn(root, path))
      ),
      [allowed] = publication({ ...roots, from: from_lang }, demos, root_li)
    accept = (dir) => {
      const names = allowed.get(dirname(dir))
      return names
        ? names.has(basename(dir))
        : componentGuide(dir, from_lang)?.meta.publish !== false
    }
    for (const path of paths)
      for (const dir of ancestorDirs(path, base))
        if (!accept(dir)) throw Error('Unpublished component: ' + basename(dir))
  }
  if (tran) await tranCmd({ cwd, dir_li, from_lang, to_li, api })
  const res = await compileNt(paths, {
      accept,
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
    using stage = outputStage()
    const out_root = stage.add(resolve(cwd, out))
    for (const asset of res.asset_li) {
      write(join(out_root, asset.filename), asset.code)
      if (mode === MODE_PROD) lang_map[asset.lang] = asset.filename
    }
    write(
      join(out_root, 'manifest.json'),
      JSON.stringify({ manifest: res.manifest, lang_map }, null, 2)
    )
    stage.commit()
  }

  return {
    manifest: res.manifest,
    lang_map,
    asset_li: res.asset_li,
    diag_li: res.diag_li
  }
}

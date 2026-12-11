import { existsSync, mkdirSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { MODE_DEV } from '@webc.site/compile/const.js'
import { bareImportAssert, importScan } from '@webc.site/compile/deps.js'
import {
  dirClean,
  fileCopy,
  isPathIn,
  posNorm,
  realDir,
  sha
} from '@webc.site/compile/fs.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { compScan, walkFiles } from '@webc.site/compile/scan.js'
import { COMP_DEP_RE, i18nTransformComp } from '@webc.site/compile/transform.js'
import { runtimeMapBuild } from '@webc.site/rsbuild/boot.js'
import { stylCompile } from '@webc.site/rsbuild/stylCheck.js'
import {
  DEFAULT_DL_OUT,
  DEFAULT_FROM,
  DEFAULT_UI_DIR,
  ERR_CLI,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { cssUrlScan } from '../lib/css.js'
import tranCmd from './tran.js'

const STYL_IMPORT_RE = /^\s*import\s+['"]\.\/_\.styl['"]\s*;?\r?\n?/m,
  RUNTIME_MAP = runtimeMapBuild().dl_map,
  RT_SRC_BY_FILE = Object.fromEntries(Object.values(RUNTIME_MAP)),
  sharedResolve = async (out_dir, rel_js, seen) => {
    if (seen.has(rel_js)) return
    seen.add(rel_js)
    const full = join(out_dir, rel_js)
    if (!existsSync(full)) return
    const { rel_li } = importScan(await read(full), full)
    for (const spec of rel_li) {
      const target = posNorm(relative(out_dir, resolve(dirname(full), spec)))
      if (target.startsWith('_/')) await sharedResolve(out_dir, target, seen)
    }
  }

// Step 1: compile ui/ components into readable, zero-npm ESM artifacts in dist/dl/
export default async ({
  ui_dir = DEFAULT_UI_DIR,
  cwd = process.cwd(),
  from_lang = DEFAULT_FROM,
  out = DEFAULT_DL_OUT,
  tran = false
} = {}) => {
  const base_dir = realDir(cwd),
    ui_root = realDir(resolve(base_dir, ui_dir)),
    out_dir = resolve(base_dir, out)

  if (tran) {
    await tranCmd({ cwd: base_dir, dir_li: [ui_dir], from_lang })
  }
  if (!existsSync(ui_root)) throw [ERR_COMP_NOT_FOUND, ui_root]

  const scanned_li = compScan(ui_root),
    comp_li = scanned_li.map((c) => c.name),
    js_comp_li = scanned_li.filter((c) => c.has_js),
    styl_only_li = scanned_li.filter((c) => !c.has_js && c.has_styl)

  if (comp_li.length === 0) throw [ERR_COMP_NOT_FOUND, ui_root]

  dirClean(out_dir)

  const entry_to_comp = new Map(),
    comp_meta_map = new Map(),
    used_rt_set = new Set()

  for (const item of scanned_li) {
    const comp = item.name,
      comp_dir = join(ui_root, comp),
      entry_abs = realDir(join(comp_dir, '_.js')),
      out_comp = join(out_dir, comp),
      file_li = [comp + '/_.js'],
      styl_path = join(comp_dir, '_.styl'),
      has_css = item.has_styl

    if (item.has_js) entry_to_comp.set(entry_abs, comp)
    mkdirSync(out_comp, { recursive: true })

    if (has_css) {
      const css_txt = stylCompile(await read(styl_path), styl_path, false)
      write(join(out_comp, '_.css'), css_txt)
      file_li.push(comp + '/_.css')

      for (const rel_asset of cssUrlScan(css_txt)) {
        const src_asset = resolve(comp_dir, rel_asset)
        if (!isPathIn(comp_dir, src_asset) || !existsSync(src_asset)) continue
        const rel_norm = posNorm(relative(comp_dir, src_asset))
        fileCopy(src_asset, join(out_comp, rel_norm))
        file_li.push(comp + '/' + rel_norm)
      }
    }

    const font_dir = join(comp_dir, 'font')
    if (existsSync(font_dir)) {
      for (const src_font of walkFiles(font_dir)) {
        const rel_norm = posNorm(relative(comp_dir, src_font))
        fileCopy(src_font, join(out_comp, rel_norm))
        file_li.push(comp + '/' + rel_norm)
      }
    }

    let i18n_meta = null
    if (existsSync(join(comp_dir, 'i18n', from_lang, '_.nt'))) {
      const nt_res = await compileNt({
          dir_li: [comp_dir],
          cwd: comp_dir,
          from_lang,
          mode: MODE_DEV,
          include_demo: false
        }),
        lang_li = nt_res.asset_li.map((a) => a.lang).sort()
      for (const asset of nt_res.asset_li) {
        write(join(out_comp, 'i18n', asset.lang + '.js'), asset.code)
      }
      i18n_meta = {
        from: from_lang,
        lang_li,
        keys: nt_res.manifest['.']?.keys ?? {}
      }
    }

    comp_meta_map.set(comp, {
      comp_dir,
      entry_abs,
      has_css,
      file_li,
      i18n_meta
    })
  }

  if (js_comp_li.length > 0) {
    const build_res = await Bun.build({
      entrypoints: js_comp_li.map((c) => join(ui_root, c.name, '_.js')),
      root: ui_root,
      outdir: out_dir,
      format: 'esm',
      splitting: true,
      minify: false,
      naming: { entry: '[dir]/[name].[ext]', chunk: '_/[name]-[hash].[ext]' },
      plugins: [
        {
          name: 'webc:dl',
          setup: (build) => {
            build.onResolve({ filter: /^@webc\.site\// }, ({ path }) => {
              const rt = RUNTIME_MAP[path]
              if (!rt) return null
              used_rt_set.add(rt[0])
              return { path: '../_/' + rt[0], external: true }
            })

            build.onResolve({ filter: /^\.\.?\// }, ({ path, importer }) => {
              if (!importer) return null
              const imp_real = realDir(importer),
                target_real = realDir(resolve(dirname(imp_real), path)),
                target_comp = entry_to_comp.get(target_real)
              if (!target_comp) return null
              const src_comp = entry_to_comp.get(imp_real)
              if (target_comp !== src_comp) {
                return { path: '../' + target_comp + '/_.js', external: true }
              }
              return null
            })

            build.onLoad({ filter: /\/_\.js$/ }, async ({ path }) => {
              const comp = entry_to_comp.get(realDir(path))
              if (!comp) return null
              const meta = comp_meta_map.get(comp)
              let code = await read(path)
              if (meta.has_css && STYL_IMPORT_RE.test(code)) {
                used_rt_set.add('css.js')
                code = code.replace(
                  STYL_IMPORT_RE,
                  "import { cssLoad } from '@webc.site/rsbuild/css.js'\ncssLoad(new URL('./_.css', import.meta.url))\n"
                )
              }
              if (meta.i18n_meta) {
                used_rt_set.add('i18n.js')
                code = i18nTransformComp(
                  code,
                  path,
                  meta.i18n_meta.keys,
                  meta.i18n_meta.from,
                  meta.i18n_meta.lang_li,
                  './i18n/'
                ).code
              }
              return { contents: code, loader: 'js' }
            })
          }
        }
      ]
    })

    if (!build_res.success) {
      throw [ERR_CLI, build_res.logs?.[0]?.message || 'dl bundle failed']
    }
  }

  for (const item of styl_only_li) {
    used_rt_set.add('css.js')
    write(
      join(out_dir, item.name, '_.js'),
      "import { cssLoad } from '../_/css.js'\ncssLoad(new URL('./_.css', import.meta.url))\n"
    )
  }

  for (const rt_file of [...used_rt_set].sort()) {
    const src_file = RT_SRC_BY_FILE[rt_file],
      rt_res = await Bun.build({
        entrypoints: [src_file],
        format: 'esm',
        minify: false
      })
    if (!rt_res.success || rt_res.outputs.length === 0) {
      throw [ERR_CLI, 'runtime bundle failed: ' + rt_file]
    }
    write(join(out_dir, '_', rt_file), await rt_res.outputs[0].text())
  }

  await bareImportAssert(out_dir, ERR_CLI)

  const comp_manifest = {}
  for (const comp of comp_li) {
    const meta = comp_meta_map.get(comp),
      entry_out = join(out_dir, comp, '_.js'),
      { rel_li } = importScan(await read(entry_out), entry_out),
      dep_set = new Set(),
      chunk_set = new Set()

    for (const spec of rel_li) {
      if (spec.startsWith('../_/')) {
        await sharedResolve(out_dir, '_/' + spec.slice(5), chunk_set)
      } else {
        const match = spec.match(COMP_DEP_RE)
        if (match && match[1] !== comp) dep_set.add(match[1])
      }
    }

    comp_manifest[comp] = {
      deps: [...dep_set].sort(),
      chunks: [...chunk_set].sort(),
      files: meta.file_li.sort(),
      i18n: meta.i18n_meta
        ? { from: meta.i18n_meta.from, lang_li: meta.i18n_meta.lang_li }
        : null
    }
  }

  const hash_map = {}
  for (const full of walkFiles(out_dir).sort()) {
    const rel = posNorm(relative(out_dir, full))
    hash_map[rel] = sha(await readFile(full))
  }

  const manifest = { version: 1, comp: comp_manifest, hash: hash_map }
  write(join(out_dir, 'manifest.json'), JSON.stringify(manifest, null, 2))
  return { out_dir, comp_li, manifest }
}

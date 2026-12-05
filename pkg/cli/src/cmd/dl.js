import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync
} from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import read from '@1-/read'
import write from '@3-/write'
import { importScan } from '@webc.site/compile/deps.js'
import { posNorm, realDir } from '@webc.site/compile/fs.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { i18nTransformComp } from '@webc.site/compile/transform.js'
import { stylCompile } from '@webc.site/rsbuild/stylCheck.js'
import {
  DEFAULT_DL_OUT,
  DEFAULT_FROM,
  DEFAULT_UI_DIR,
  ERR_CLI,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { cssUrlScan, sha12 } from '../lib/css.js'
import tranCmd from './tran.js'

const STYL_IMPORT_RE = /^\s*import\s+['"]\.\/_\.styl['"]\s*;?\r?\n?/m,
  rtResolve = (spec) => fileURLToPath(import.meta.resolve(spec)),
  RUNTIME_MAP = {
    '@webc.site/web': ['web.js', rtResolve('@webc.site/web')],
    '@webc.site/web/clip.js': [
      'web-clip.js',
      rtResolve('@webc.site/web/clip.js')
    ],
    '@webc.site/web/scroll.js': [
      'web-scroll.js',
      rtResolve('@webc.site/web/scroll.js')
    ],
    '@webc.site/web/css.js': ['css.js', rtResolve('@webc.site/web/css.js')],
    '@webc.site/rx': ['rx.js', rtResolve('@webc.site/rx')],
    '@webc.site/i18n': ['i18n.js', rtResolve('@webc.site/i18n')]
  },
  RT_SRC_BY_FILE = Object.fromEntries(Object.values(RUNTIME_MAP)),
  walkFiles = (dir) => {
    const out_li = []
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) out_li.push(...walkFiles(full))
      else out_li.push(full)
    }
    return out_li
  },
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

  const comp_li = readdirSync(ui_root, { withFileTypes: true })
    .filter(
      (d) =>
        d.isDirectory() &&
        !d.name.startsWith('.') &&
        existsSync(join(ui_root, d.name, '_.js'))
    )
    .map((d) => d.name)
    .sort()

  if (comp_li.length === 0) throw [ERR_COMP_NOT_FOUND, ui_root]

  rmSync(out_dir, { recursive: true, force: true })
  mkdirSync(out_dir, { recursive: true })

  const entry_to_comp = new Map(),
    comp_meta_map = new Map(),
    used_rt_set = new Set()

  for (const comp of comp_li) {
    const comp_dir = join(ui_root, comp),
      entry_abs = realDir(join(comp_dir, '_.js')),
      out_comp = join(out_dir, comp),
      files_li = [comp + '/_.js'],
      styl_path = join(comp_dir, '_.styl'),
      has_css = existsSync(styl_path)

    entry_to_comp.set(entry_abs, comp)
    mkdirSync(out_comp, { recursive: true })

    if (has_css) {
      const css_txt = stylCompile(await read(styl_path), styl_path, false)
      write(join(out_comp, '_.css'), css_txt)
      files_li.push(comp + '/_.css')

      for (const rel_asset of cssUrlScan(css_txt)) {
        const src_asset = resolve(comp_dir, rel_asset)
        if (!src_asset.startsWith(comp_dir + '/') || !existsSync(src_asset)) {
          continue
        }
        const rel_norm = posNorm(relative(comp_dir, src_asset)),
          dst_asset = join(out_comp, rel_norm)
        mkdirSync(dirname(dst_asset), { recursive: true })
        copyFileSync(src_asset, dst_asset)
        files_li.push(comp + '/' + rel_norm)
      }
    }

    let i18n_meta = null
    if (existsSync(join(comp_dir, 'i18n', from_lang, '_.nt'))) {
      const nt_res = await compileNt({
          dir_li: [comp_dir],
          cwd: comp_dir,
          from_lang,
          target: 'web',
          mode: 'dev',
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
      files_li,
      i18n_meta
    })
  }

  const build_res = await Bun.build({
    entrypoints: comp_li.map((c) => join(ui_root, c, '_.js')),
    root: ui_root,
    outdir: out_dir,
    format: 'esm',
    splitting: true,
    minify: false,
    naming: { entry: '[dir]/[name].[ext]', chunk: '_/[name]-[hash].[ext]' },
    plugins: [
      {
        name: 'webc:dl',
        setup(build) {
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
                "import { cssLoad } from '@webc.site/web/css.js'\ncssLoad(new URL('./_.css', import.meta.url))\n"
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

  for (const full of walkFiles(out_dir)) {
    if (!full.endsWith('.js')) continue
    const { pkg_li } = importScan(await read(full), full)
    if (pkg_li.length > 0) {
      throw [
        ERR_CLI,
        'bare npm import remained in ' +
          posNorm(relative(out_dir, full)) +
          ': ' +
          pkg_li.join(', ')
      ]
    }
  }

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
        const match = spec.match(/^\.\.\/([^/]+)\/_\.js$/)
        if (match && match[1] !== comp) dep_set.add(match[1])
      }
    }

    comp_manifest[comp] = {
      deps: [...dep_set].sort(),
      chunks: [...chunk_set].sort(),
      files: meta.files_li.sort(),
      i18n: meta.i18n_meta
        ? { from: meta.i18n_meta.from, lang_li: meta.i18n_meta.lang_li }
        : null
    }
  }

  const hash_map = {}
  for (const full of walkFiles(out_dir).sort()) {
    const rel = posNorm(relative(out_dir, full))
    hash_map[rel] = sha12(readFileSync(full))
  }

  const manifest = { version: 1, comp: comp_manifest, hash: hash_map }
  write(join(out_dir, 'manifest.json'), JSON.stringify(manifest, null, 2))
  return { out_dir, comp_li, manifest }
}

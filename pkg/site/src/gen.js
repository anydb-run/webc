import { existsSync } from 'node:fs'
import { join, relative } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { langRead } from '@webc.site/compile/intl/compile.js'
import { posNorm } from '@webc.site/compile/fs.js'
import { GEN_DIR_NAME, GEN_HEADER } from './const.js'
import { VIEW_404, VIEW_NAME_LI, viewIdOf } from './proto.js'
import { viewResolve } from './resolve.js'

// Only overwrite generated files when bytes change so dev watchers stay quiet
const writeIfChanged = async (file, content) => {
    if (existsSync(file) && (await read(file)) === content) return false
    write(file, content)
    return true
  },
  relImport = (from_dir, target) => {
    const rel = posNorm(relative(from_dir, target))
    return rel.startsWith('.') ? rel : './' + rel
  },
  contextCode = (conf, route, gen_dir, key_li) => {
    const use_cat = route.use_ui,
      use_i18n = conf.has_i18n && key_li.length > 0,
      i18n_spec = use_i18n
        ? relImport(gen_dir, join(conf.webc_ui_root, '$i18n/_.js'))
        : '',
      line_li = [
        GEN_HEADER,
        use_cat ? "import { COMP_LI } from '@webc.site/catalog'" : '',
        use_i18n ? 'import { $i18n } from ' + JSON.stringify(i18n_spec) : '',
        "import { DOC_COMP_LI, NAV_LI, SITE_AUTHOR, SITE_NAME } from '@webc.site/meta'",
        '',
        use_i18n ? 'export default (onChange) => {' : 'export default () => {',
        use_i18n ? '  let t = {}' : '',
        use_i18n
          ? '  $i18n((' +
            key_li.join(', ') +
            ') => {\n    t = { ' +
            key_li.join(', ') +
            ' }\n    onChange?.(t)\n  })'
          : '',
        '  return (lang, out) => [',
        '    lang,',
        '    out,',
        '    SITE_NAME,',
        '    SITE_AUTHOR,',
        use_i18n ? '    t,' : '    {},',
        '    NAV_LI,',
        use_cat ? '    COMP_LI,' : '    [],',
        '    DOC_COMP_LI',
        '  ]',
        '}',
        ''
      ]
    return line_li
      .filter((line, idx) => line !== '' || line_li[idx - 1] !== '')
      .join('\n')
  },
  viewLoadCode = (conf, route, gen_dir) => {
    const view_set = new Set()
    for (const page of route.page_li) {
      const id = page.boot[0]
      if (id > 0) view_set.add(id)
    }
    if (conf.not_found_view) {
      const id = viewIdOf(conf.not_found_view)
      if (id > 0) view_set.add(id)
    }
    const max_id = view_set.size ? Math.max(...view_set) : VIEW_404,
      slot_li = ['  null']
    for (let id = 1; id <= max_id; ++id) {
      const name = view_set.has(id) && VIEW_NAME_LI[id],
        [is_local, target] = name ? viewResolve(conf.site_dir, name) : []
      if (target) {
        const spec = is_local ? relImport(gen_dir, target) : target
        slot_li.push(
          '  () => import(/* webpackChunkName: "v' +
            id +
            '" */ ' +
            JSON.stringify(spec) +
            ')'
        )
      } else {
        slot_li.push('  null')
      }
    }
    return [
      GEN_HEADER,
      'const LOAD_LI = [',
      slot_li.join(',\n'),
      ']',
      '',
      '// Dynamically import [compiledPugDomFactory, mount] tuple for the given numeric view ID',
      'export default async (view_id) => (await LOAD_LI[view_id]()).default',
      ''
    ].join('\n')
  }

// Production mounts the same sources as virtual modules. Only dev and gen write them.
export const siteSources = (conf, route, dict) => {
    const dir = join(conf.site_dir, GEN_DIR_NAME)
    return {
      [join(dir, 'context.js')]: contextCode(
        conf,
        route,
        dir,
        Object.keys(dict ?? {})
      ),
      [join(dir, 'viewLoad.js')]: viewLoadCode(conf, route, dir)
    }
  },
  siteGen = async (conf, route) => {
    const dict = await langRead(join(conf.i18n_dir, conf.from)),
      changed = await Promise.all(
        Object.entries(siteSources(conf, route, dict)).map(([file, code]) =>
          writeIfChanged(file, code)
        )
      )
    return {
      gen_dir: join(conf.site_dir, GEN_DIR_NAME),
      changed: changed.some(Boolean)
    }
  }

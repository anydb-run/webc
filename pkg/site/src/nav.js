import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import ntLoad from '@i18n.site/nt/load.js'
import { isArr, isObj, isStr } from '@webc.site/compile/type.js'
import { BACK_ALL, BACK_MOB, BACK_NONE } from './proto.js'
import { outNorm } from './url.js'

export const toArr = (v) => (isArr(v) ? v : v ? [v] : []),
  // nt values may be real booleans or the strings 'true' / 'false'
  boolOf = (v, def) => (v === undefined ? def : v === true || v === 'true')

const // Static prefix of an out template ('doc/{name}' -> 'doc/'), the whole out when it has no placeholder
  outPrefix = (out) => out.split('{')[0],
  // Entries of a nav / route dict keyed by out; an empty value (`about:`) is an item with all defaults
  entryOf = (dict) =>
    isObj(dict)
      ? Object.entries(dict).map(([out, item]) => [
          outNorm(out),
          isObj(item) ? item : {}
        ])
      : [],
  // Nav tuple of a nav item: [i18n_key, href_out, match]; `i18n` defaults to `out`
  navOf = (out, item) => {
    const href = item.href ? outNorm(String(item.href)) : out
    if (href.includes('{')) {
      throw new Error('Nav item needs an explicit href for out: ' + out)
    }
    return [String(item.i18n || out), href, outPrefix(out)]
  }

// Validate external social/repo link entries from site.nt `li:`
export const linkList = (links) => {
    if (!links) return []
    if (!isObj(links)) throw new Error('Expected a mapping in li')
    const link_li = Object.entries(links)
    for (const [key, href] of link_li) {
      if (
        !/^[a-z][a-z0-9_-]*$/.test(key) ||
        !isStr(href) ||
        !/^https?:\/\//i.test(href) ||
        !URL.canParse(href)
      )
        throw new Error('Invalid li entry: ' + key)
    }
    return link_li
  },
  // Normalize site.nt `nav:` and `route:` declarations into [nav_li, route_li, back_li]
  navParse = (raw, app) => {
    // Deduplicated back-slot table indexed by back_id (0 = no back button): [[mode, out, i18n_key], ...]
    const back_li = [[BACK_NONE, '', '']],
      backIdRegister = (raw_back) => {
        if (!isObj(raw_back)) return 0
        const mode_str = String(raw_back.mode || 'all').trim(),
          mode = mode_str === 'mob' ? BACK_MOB : BACK_ALL,
          out = outNorm(raw_back.out),
          i18n_key = String(raw_back.i18n || '')
        for (let i = 1; i < back_li.length; ++i) {
          const b = back_li[i]
          if (b[0] === mode && b[1] === out && b[2] === i18n_key) return i
        }
        back_li.push([mode, out, i18n_key])
        return back_li.length - 1
      },
      // `nav` and `route` items share one shape; a page without `src` is virtual
      routeOf = ([out, r]) => ({
        src: String(r.src || ''),
        ignore: toArr(r.ignore).map(String),
        out,
        view: String(r.view || 'doc'),
        rss: app ? '' : r.rss === true ? 'true' : String(r.rss || ''),
        back_id: backIdRegister(r.back),
        href_base: String(r.href_base || ''),
        dir_base: String(r.dir_base || ''),
        img_base: String(r.img_base || ''),
        ext_blank: boolOf(r.ext_blank)
      }),
      nav_entry_li = entryOf(raw.nav),
      entry_li = [...nav_entry_li, ...entryOf(raw.route)],
      route_li = entry_li.map(routeOf),
      nav_li = nav_entry_li.map(([out, item]) => navOf(out, item))

    if (new Set(route_li.map((r) => r.out)).size !== route_li.length) {
      throw new Error('Duplicate out in nav and route')
    }
    return [nav_li, route_li, back_li]
  },
  // Read active view names enabled in site/site.nt (nav + route + default http404)
  siteViewsOf = (site_dir) => {
    const conf_path = join(site_dir, 'site.nt')
    if (!existsSync(conf_path)) return []
    const raw = ntLoad(readFileSync(conf_path, 'utf8'))
    if (!isObj(raw)) return []
    const [, route_li] = navParse(raw, false),
      view_set = new Set(route_li.map((r) => r.view))
    if (boolOf(raw.not_found, true)) view_set.add('http404')
    return [...view_set]
  }

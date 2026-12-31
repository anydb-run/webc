import cachedLoad from '../../../ui/rx/cache.js'
import {
  BG_POST,
  BP_OUT,
  FLAG_BLOG_IDX,
  FLAG_DRAFT,
  FLAG_MATH,
  SB_GROUP,
  SIDE_BLOG,
  SIDE_DOC,
  SIDE_SEARCH,
  SIDE_UI_LS,
  VIEW_BLOG,
  VIEW_UI,
  viewSideId
} from './proto.js'
import { blogSide } from './blog.js'
import { lsBuild } from './catalog.js'
import { docPathMap } from './docPath.js'
import { docSideBuild } from './docNav.js'
import { sourceIndex, hrefResolver } from './markdown.js'
import { markdownPublish } from './seo/content.js'
import markdown from './seo/markdown.js'
import { markdownLoad } from './ui.js'
import { hrefOf } from './url.js'
import { viewPayload, viewStripH1, viewTitleOf } from './viewSpec.js'

const EMPTY_MD = {
    html: '',
    title: '',
    desc: '',
    toc_li: [],
    meta: {},
    has_math: false
  },
  pageResult = (conf, lang, dict, page, md_res, hist, side_id, side_li) => {
    const [view_id, base_flags] = page.boot,
      is_ui = view_id === VIEW_UI,
      title = is_ui ? page.comp_name : md_res.title || page.out,
      brief = is_ui ? md_res.title : md_res.desc,
      site_title = dict.title || conf.name,
      page_title = viewTitleOf(
        view_id,
        base_flags & FLAG_BLOG_IDX,
        site_title,
        dict,
        title
      ),
      page_desc = md_res.desc || brief || dict.brief || '',
      is_draft = Boolean(page.draft),
      has_lang = page.source?.text(lang) !== undefined,
      has_md = has_lang && !is_draft,
      md_url = has_md && conf.mode !== 'app' ? md_res.md_url : '',
      flags =
        base_flags |
        (md_res.has_math ? FLAG_MATH : 0) |
        (is_draft ? FLAG_DRAFT : 0),
      page_tuple = [
        view_id,
        page_title,
        page_desc,
        flags,
        side_id,
        md_url,
        ...viewPayload(view_id, md_res, page, hist, conf.author)
      ],
      doc = has_md
        ? {
            out: page.out,
            rss: page.rss,
            view: view_id,
            title,
            summary: brief,
            href: hrefOf(lang, page.out),
            html: md_res.html,
            md_url,
            md_file: md_res.md_file,
            created: hist ? hist.created : md_res.meta.date
          }
        : null

    return [page_tuple, side_li, doc]
  },
  searchManifest = (built_li, docs) => {
    const paths = docPathMap(docs),
      out_li = []
    for (const [, , doc] of built_li) {
      if (doc) out_li.push([doc.out, doc.title, paths.get(doc.out)])
    }
    return out_li
  }

// A dev renderer keeps each language live. A build releases it after packing.
export default async (
  conf,
  { page_li, comp_li, use_ui, doc_groups = new Map(), doc_order = [] },
  history_map,
  langInfo,
  emit
) => {
  const publishMarkdown = markdownPublish(conf, emit),
    md_mod = await markdownLoad(conf.ui_root),
    doc_li = page_li.filter(
      ({ source, boot: [view], out }) =>
        source && viewSideId(view, out) === SIDE_DOC
    ),
    blog_li = page_li.filter(
      ({ source, boot: [view] }) => source && view === VIEW_BLOG
    ),
    language_map = new Map(),
    bind = (lang) => {
      let index
      const md_cache = new Map(),
        side_cache = new Map(),
        parse = async (page) => {
          index ??= sourceIndex(conf.ui_root, lang, page_li)
          const {
              source,
              boot: [view_id]
            } = page,
            raw = source.text(lang),
            file = source.fallback?.has(lang)
              ? source.abs_file
              : page.langFile(lang)
          if (!raw) return EMPTY_MD
          const resolve = hrefResolver(conf, page, lang, file, index),
            options = md_mod
              .mdOptions()
              .setStripH1(viewStripH1(view_id))
              .setExtBlank(page.ext_blank ?? conf.md.ext_blank)
              .setHrefResolve(resolve),
            res = await md_mod.render(raw, options)
          res.meta = source.meta
          if (conf.mode !== 'app' && !page.draft)
            [res.md_url, res.md_file] = await publishMarkdown(
              lang,
              page.out,
              markdown(raw, resolve)
            )

          return res
        },
        mdParsed = (page) => cachedLoad(md_cache, page, parse),
        sideRead = async (id) => {
          if (id === SIDE_UI_LS) return lsBuild(conf.ui_root, lang, comp_li)
          if (id === SIDE_DOC)
            return docSideBuild(doc_li, doc_groups, doc_order, lang, mdParsed)
          if (id === SIDE_SEARCH) {
            const built_li = await Promise.all(
              page_li
                .filter((p) => !p.draft && p.source?.text(lang) !== undefined)
                .map(build)
            )
            return searchManifest(built_li, await side(SIDE_DOC))
          }
          const [dict, rss_li] = await langInfo(lang)
          return blogSide(
            blog_li.filter((page) => page.source.text(lang) !== undefined),
            mdParsed,
            history_map,
            dict,
            rss_li
          )
        },
        side = (id) => cachedLoad(side_cache, id, sideRead),
        build = async (page) => {
          const [view_id, base_flags] = page.boot,
            is_blog_idx = base_flags & FLAG_BLOG_IDX,
            side_id = viewSideId(view_id, page.out),
            [[dict], side_li] = await Promise.all([
              langInfo(lang),
              side_id ? side(side_id) : null
            ])

          let md_res = EMPTY_MD,
            src_out = page.out
          if (page.source?.text(lang) !== undefined) {
            md_res = await mdParsed(page)
          } else if (is_blog_idx) {
            const latest_out = side_li[SB_GROUP][0]?.[BG_POST][0][BP_OUT],
              src = latest_out && blog_li.find((p) => p.out === latest_out)
            if (src) {
              src_out = src.out
              md_res = await mdParsed(src)
            }
          }

          return pageResult(
            conf,
            lang,
            dict,
            page,
            md_res,
            history_map.get(src_out),
            side_id,
            side_li
          )
        }
      return { side, build }
    },
    language = (lang) => {
      if (!language_map.has(lang)) language_map.set(lang, bind(lang))
      return language_map.get(lang)
    },
    sideBuild = (lang, id) => {
      if (
        id !== SIDE_DOC &&
        id !== SIDE_BLOG &&
        id !== SIDE_UI_LS &&
        id !== SIDE_SEARCH
      )
        return
      return language(lang).side(id)
    },
    pageBuild = (page, lang) => language(lang).build(page),
    languageBuild = async (lang) => {
      const { side, build } = language(lang)
      try {
        const [docs, blog, catalog, built_li] = await Promise.all([
            side(SIDE_DOC),
            side(SIDE_BLOG),
            use_ui ? side(SIDE_UI_LS) : null,
            Promise.all(page_li.map(build))
          ]),
          side_li = [null, docs.length ? docs : null, blog, catalog]
        if (conf.mode === 'app')
          side_li[SIDE_SEARCH] = searchManifest(built_li, docs)
        return [side_li, built_li]
      } finally {
        language_map.delete(lang)
      }
    }
  return [sideBuild, pageBuild, languageBuild]
}

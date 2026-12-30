import { blogDateOf } from './blog.js'
import { SIDE_BLOG, SIDE_DOC, SIDE_NONE, SIDE_UI_LS } from './proto.js'

const tocTuples = (toc_li) =>
    toc_li.map(({ level, id, text }) => [level, id, text]),
  docPayload = ({ title, toc_li, html }) => [title, tocTuples(toc_li), html],
  // Build-time metadata indexed by numeric VIEW_* ID
  SPEC_LI = [
    null,
    // VIEW_HOME
    {
      pug: 'home.pug',
      strip_h1: true,
      side: () => SIDE_NONE,
      title: (site_title) => site_title,
      payload: (md) => [md.html],
      llm_group: (dict) => dict.nav_doc
    },
    // VIEW_DOC
    {
      pug: 'doc.pug',
      strip_h1: true,
      side: (out) =>
        out === 'doc' || out.startsWith('doc/') ? SIDE_DOC : SIDE_NONE,
      title: (site_title, _dict, title) => title + ' · ' + site_title,
      payload: (md) => docPayload(md),
      llm_group: (dict) => dict.nav_doc
    },
    // VIEW_BLOG
    {
      pug: 'blog.pug',
      strip_h1: true,
      side: () => SIDE_BLOG,
      title: (site_title, dict, title, is_blog_idx) =>
        (is_blog_idx ? dict.blog || 'Blog' : title) + ' · ' + site_title,
      payload: (md, _page, hist, author) => [
        ...docPayload(md),
        blogDateOf(md.meta, hist),
        md.meta.author || author
      ],
      llm_group: (dict) => dict.blog
    },
    // VIEW_UI_LS
    {
      pug: 'uiLs.pug',
      strip_h1: false,
      side: () => SIDE_UI_LS,
      title: (site_title, dict) =>
        (dict.all || dict.ui || 'UI') + ' · ' + site_title,
      payload: () => [],
      llm_group: (dict) => dict.nav_doc
    },
    // VIEW_UI
    {
      pug: 'ui.pug',
      strip_h1: true,
      side: () => SIDE_NONE,
      title: (site_title, _dict, title) => title + ' · ' + site_title,
      payload: (md, page) => [page.comp_name, md.title, md.html],
      llm_group: (dict) => dict.ui
    },
    // VIEW_404
    {
      pug: '404.pug',
      strip_h1: false,
      side: () => SIDE_NONE,
      title: (site_title) => '404 · ' + site_title,
      payload: () => [],
      llm_group: (dict) => dict.nav_doc
    }
  ]

export const viewPugOf = (view_id) => SPEC_LI[view_id]?.pug || '',
  viewStripH1 = (view_id) => Boolean(SPEC_LI[view_id]?.strip_h1),
  viewSideId = (view_id, out) => SPEC_LI[view_id]?.side(out) ?? SIDE_NONE,
  viewTitleOf = (view_id, is_blog_idx, site_title, dict, title) =>
    SPEC_LI[view_id]
      ? SPEC_LI[view_id].title(site_title, dict, title, is_blog_idx)
      : title + ' · ' + site_title,
  viewPayload = (view_id, md, page, hist, author) =>
    SPEC_LI[view_id] ? SPEC_LI[view_id].payload(md, page, hist, author) : [],
  viewLlmGroup = (view_id, dict) =>
    SPEC_LI[view_id] ? SPEC_LI[view_id].llm_group(dict) : dict.nav_doc

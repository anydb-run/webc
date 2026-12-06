import { COMP_LI } from '@webc.site/catalog'
import { $add, $div } from '@webc.site/web'
import { $i18n, onLang } from '@webc.site/i18n'
import Card from '../../ui/Card/_.js'
import H1 from '../../ui/H1/_.js'
import O from '../../ui/O/_.js'

const META_MAP = new Map(COMP_LI.map((c) => [c.name, c])),
  DOC_SET = new Set(['Code', 'H1', 'Md', 'O']),
  groupSplit = (item_li) => {
    const style_li = [],
      js_li = [],
      ui_li = [],
      doc_li = []
    item_li.forEach((item) => {
      const [name] = item,
        kind = META_MAP.get(name)?.kind
      if (kind === 'style') style_li.push(item)
      else if (kind === 'js') js_li.push(item)
      else if (DOC_SET.has(name)) doc_li.push(item)
      else ui_li.push(item)
    })
    return [style_li, js_li, ui_li, doc_li]
  }

// Mount grouped catalog homepage with H1 header and categorized O + Card grids
export default (host, go, lsFetch, onReady) => {
  const page = $div('IndexPage'),
    [setTitle, setBrief, un_h1] = H1(page, 'WebC', ''),
    onPick = ([, , href]) => go?.(href),
    makeSection = () => {
      const sec = $div('Section'),
        [setHead, un_o] = O(sec, ''),
        [setCards, un_card] = Card(sec, [], onPick)
      $add(page, sec)
      return { setHead, setCards, un_o, un_card }
    },
    sec_style = makeSection(),
    sec_ui = makeSection(),
    sec_doc = makeSection(),
    sec_js = makeSection(),
    renderGroups = (raw_li) => {
      const [style_li, js_li, ui_li, doc_li] = groupSplit(
        raw_li.map(([name, desc]) => [name, desc, '/' + name])
      )
      sec_style.setCards(style_li)
      sec_js.setCards(js_li)
      sec_ui.setCards(ui_li)
      sec_doc.setCards(doc_li)
    }

  renderGroups(COMP_LI.map((c) => [c.name, '']))
  $add(host, page)

  let active = true,
    seq = 0

  const un_i18n = $i18n((title, brief, cat_style, cat_js, cat_ui, cat_doc) => {
      setTitle(title)
      setBrief(brief)
      sec_style.setHead(cat_style)
      sec_js.setHead(cat_js)
      sec_ui.setHead(cat_ui)
      sec_doc.setHead(cat_doc)
    }),
    un_lang = onLang(async (code) => {
      const my_seq = ++seq,
        item_li = await lsFetch(code)
      if (!active || my_seq !== seq) return
      renderGroups(item_li)
      onReady?.()
    })

  onReady?.()

  return () => {
    active = false
    un_lang()
    un_i18n()
    ;[sec_style, sec_ui, sec_doc, sec_js].forEach((sec) => {
      sec.un_card()
      sec.un_o()
    })
    un_h1()
  }
}

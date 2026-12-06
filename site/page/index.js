import { COMP_LI } from '@webc.site/catalog'
import { $add, $div } from '@webc.site/web'
import { $i18n, onLang } from '@webc.site/i18n'
import Card from '../../ui/Card/_.js'
import H1 from '../../ui/H1/_.js'
import O from '../../ui/O/_.js'

// Mount seamless catalog homepage with centered H1, blue-ring O heading, and Card grid
export default (host, go, lsGet, onReady) => {
  const page = $div('IndexPage'),
    [setTitle, setBrief, un_h1] = H1(page, 'WebC', ''),
    [setCompTitle, un_o] = O(page, ''),
    [setList, un_card] = Card(
      page,
      COMP_LI.map((c) => [c.name, '', '/' + c.name]),
      ([, , href]) => go?.(href)
    )

  $add(host, page)

  let active = true,
    seq = 0

  const un_i18n = $i18n((title, brief, comp) => {
      setTitle(title)
      setBrief(brief)
      setCompTitle(comp)
    }),
    un_lang = onLang(async (code) => {
      const my_seq = ++seq,
        item_li = await lsGet(code)
      if (!active || my_seq !== seq) return
      setList(item_li.map(([name, desc]) => [name, desc, '/' + name]))
      onReady?.()
    })

  onReady?.()

  return () => {
    active = false
    un_lang()
    un_i18n()
    un_card()
    un_o()
    un_h1()
  }
}

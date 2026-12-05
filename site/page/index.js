import { COMP_LI, FROM_LANG } from '@webc.site/catalog'
import { $a, $add, $attr, $div, $new, $on, $span, $txt } from '@webc.site/web'
import { $i18n, onLang } from '@webc.site/i18n'

const lsFetch = async (lang) => {
  let res = await fetch('/ls/' + encodeURIComponent(lang) + '.json')
  if (!res.ok || !res.headers.get('content-type')?.includes('json')) {
    res = await fetch('/ls/' + encodeURIComponent(FROM_LANG) + '.json')
  }
  if (!res.ok) return COMP_LI.map((c) => [c.name, '', c.has_demo ? 1 : 0])
  return res.json()
}

// Mount catalog homepage listing and filtering discovered components
export default (host, _go, onReady) => {
  const page = $div('IndexPage'),
    hero = $div('Hero'),
    h1 = $new('h1', 'HeroTitle'),
    sub = $div('HeroBrief'),
    search_bar = $div('SearchBar'),
    search_ipt = $new('input', 'SearchInput'),
    count_badge = $span('CountBadge'),
    grid = $div('CardGrid')

  $attr(search_ipt, 'type', 'search')
  $add(hero, h1, sub)
  $add(search_bar, search_ipt, count_badge)
  $add(page, hero, search_bar, grid)
  $add(host, page)

  let active = true,
    seq = 0,
    query = '',
    countTpl = (n) => String(n),
    full_li = COMP_LI.map((c) => [c.name, '', c.has_demo ? 1 : 0])

  const renderCards = () => {
      const q = query.trim().toLowerCase(),
        shown_li = q
          ? full_li.filter(
              ([name, desc]) =>
                name.toLowerCase().includes(q) ||
                (desc || '').toLowerCase().includes(q)
            )
          : full_li
      $txt(count_badge, countTpl(shown_li.length))
      grid.textContent = ''
      for (let i = 0; i < shown_li.length; ++i) {
        const [name, desc] = shown_li[i],
          card = $a('CompCard'),
          c_name = $span('CompName'),
          c_desc = $span('CompDesc')
        $attr(card, 'href', '/' + name)
        $txt(c_name, name)
        $txt(c_desc, desc || name)
        $add(card, c_name, c_desc)
        $add(grid, card)
      }
      onReady?.()
    },
    un_input = $on(search_ipt, 'input', () => {
      query = search_ipt.value || ''
      renderCards()
    }),
    un_i18n = $i18n((title, brief, search, count_n) => {
      $txt(h1, title)
      $txt(sub, brief)
      $attr(search_ipt, 'placeholder', search)
      countTpl = count_n
      $txt(count_badge, countTpl(full_li.length))
      if (query) renderCards()
    }),
    un_lang = onLang(async (code) => {
      const my_seq = ++seq,
        item_li = await lsFetch(code)
      if (!active || my_seq !== seq) return
      full_li = item_li
      renderCards()
    })

  renderCards()

  return () => {
    active = false
    un_input()
    un_i18n()
    un_lang()
  }
}

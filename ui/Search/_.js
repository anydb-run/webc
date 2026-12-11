import './_.styl'
import '../Btn/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $hub,
  $label,
  $new,
  $on,
  $span,
  $toggle,
  $txt,
  $un
} from '../dom/_.js'
import { $i18n, onLang } from '@webc.site/i18n'
import { hook } from '../rx/_.js'
import Box from '../Box/_.js'
import Card from '../Card/_.js'
import Pop from '../Pop/_.js'
import Scroll from '../Scroll/_.js'
import { isEditable } from '../key/_.js'

const C_ROOT = 'Search',
  C_BOX = 'Wide SearchBox',
  C_HEAD = 'SearchHead',
  C_ICO = 'SearchIco',
  C_IPT = 'SearchIpt',
  C_CLR = 'ClearBtn',
  C_HIDE = 'Hide',
  C_LIST = 'SearchList',
  C_EMPTY = 'SearchEmpty',
  C_TRIG = 'SearchBtn BtnC',
  C_TRIG_ICO = 'Ico',
  filterItems = (item_li, query) => {
    const tok_li = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (tok_li.length === 0) return item_li
    return item_li.filter(([name, brief]) => {
      const hay = (String(name || '') + ' ' + String(brief || '')).toLowerCase()
      return tok_li.every((tok) => hay.includes(tok))
    })
  }

// Open command-palette search modal reactive to language switches and dynamic list updates
export const searchOpen = (
  pop_dom,
  source,
  { onPick = null, onClose = null, onPushSub = null } = {}
) => {
  return Box(
    (card, boxClose) => {
      const root = $div(C_ROOT),
        head = $div(C_HEAD),
        ico = $span(C_ICO),
        ipt = $new('input', C_IPT),
        clr = $btn(C_CLR + ' ' + C_HIDE),
        clr_ico = $span(C_TRIG_ICO),
        empty_el = $div(C_EMPTY)

      $attr(ipt, 'type', 'search')
      $attr(ipt, 'autocomplete', 'off')
      $add(clr, clr_ico)
      $add(head, ico, ipt, clr)
      $add(root, head)
      $add(card, root)

      const [inner, sync, un_scroll] = Scroll(root, {
          axis: 'v',
          cls: C_LIST
        }),
        [setList, setActive, un_card] = Card(inner, [], {
          onPick: (item) => {
            onPick?.(item)
            boxClose()
          }
        })

      $add(inner, empty_el)

      let active = true,
        cur_source = source,
        cur_lang = '',
        seq = 0,
        all_li = [],
        shown_li = [],
        active_idx = -1,
        query = ''

      const render = () => {
          shown_li = filterItems(all_li, query)
          active_idx = shown_li.length > 0 ? 0 : -1
          setList(shown_li)
          if (active_idx >= 0) setActive(active_idx)
          $toggle(clr, C_HIDE, !query)
          $toggle(empty_el, C_HIDE, shown_li.length > 0)
          sync()
        },
        load = async (lang = cur_lang) => {
          cur_lang = lang
          const my_seq = ++seq,
            raw =
              typeof cur_source === 'function'
                ? await cur_source(lang)
                : cur_source || []
          if (!active || my_seq !== seq) return
          all_li = Array.isArray(raw) ? raw : []
          render()
        },
        onKeyNav = (e) => {
          const n = shown_li.length
          if (n === 0) return
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault?.()
            active_idx = (active_idx + (e.key === 'ArrowDown' ? 1 : -1) + n) % n
            setActive(active_idx)
            return
          }
          if (e.key === 'Enter') {
            e.preventDefault?.()
            const picked = shown_li[active_idx >= 0 ? active_idx : 0]
            if (picked) {
              onPick?.(picked)
              boxClose()
            }
          }
        },
        focusSoon = async () => {
          await Promise.resolve()
          ipt.focus?.()
        },
        un_li = [
          () => {
            active = false
          },
          onPushSub?.((next_source) => {
            cur_source = next_source
            load(cur_lang)
          }),
          onLang(load),
          $i18n((placeholder, empty) => {
            $attr(ipt, 'placeholder', placeholder)
            $txt(empty_el, empty)
          }),
          $on(ipt, 'input', (e) => {
            query = e?.detail?.value ?? ipt.value ?? ''
            render()
          }),
          $on(clr, 'tap', () => {
            query = ''
            ipt.value = ''
            render()
            ipt.focus?.()
          }),
          $on(ipt, 'keydown', onKeyNav),
          un_card,
          un_scroll
        ]

      void focusSoon()
      return $un(un_li)
    },
    pop_dom,
    { cls: C_BOX, onClose }
  )
}

// Mount circular Search button with Pop tooltip, / or Cmd+K shortcut, and return [setList, unmount]
export default (dom, source, { pop_dom = null, onPick = null } = {}) => {
  const doc = globalThis.document,
    [onPush, emitPush] = hook()
  let cur_source = source,
    active_close = null,
    btn = null,
    tip_el = null

  const openPop = () => {
      if (active_close) return
      active_close = searchOpen(
        pop_dom,
        (lang) =>
          typeof cur_source === 'function' ? cur_source(lang) : cur_source,
        {
          onPick,
          onClose: () => {
            active_close = null
          },
          onPushSub: onPush
        }
      )
    },
    setList = (next_source) => {
      cur_source = next_source
      emitPush(next_source)
    },
    [, un_pop] = Pop(
      dom,
      (trig) => {
        btn = $btn(C_TRIG)
        const ico = $span(C_TRIG_ICO)
        $add(btn, ico)
        $add(trig, btn)
      },
      (tip) => {
        tip_el = tip
      },
      { pos: 'bottom' }
    ),
    un_i18n = $i18n((search) => {
      if (btn) $label(btn, search)
      if (tip_el) $txt(tip_el, search + '  /')
    }),
    un_tap = $on(btn, 'tap', openPop),
    un_key = $hub(doc, 'keydown', (e) => {
      if (active_close) return
      const key = e.key || '',
        is_slash = key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey,
        is_cmd_k = (e.metaKey || e.ctrlKey) && key.toLowerCase() === 'k'
      if ((is_slash && !isEditable(e.target)) || is_cmd_k) {
        e.preventDefault?.()
        openPop()
      }
    })

  return [
    setList,
    $un([() => active_close?.(), un_key, un_i18n, un_tap, un_pop])
  ]
}

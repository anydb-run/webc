import './_.styl'
import {
  $add,
  $attr,
  $b,
  $cls,
  $div,
  $new,
  $on,
  $rm,
  $span,
  $txt
} from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'
import Box from '../Box/_.js'
import Card from '../Card/_.js'
import Pop from '../Pop/_.js'
import Scroll from '../Scroll/_.js'

const C_ROOT = 'Search',
  C_BOX = 'Wide SearchBox',
  C_HEAD = 'SearchHead',
  C_ICO = 'SearchIco',
  C_IPT = 'SearchIpt',
  C_CLR = 'ClearBtn',
  C_HIDE = 'Hide',
  C_LIST = 'SearchList',
  C_EMPTY = 'SearchEmpty',
  C_TRIG = 'SearchBtn',
  C_TRIG_ICO = 'Ico',
  isEditable = (el) => {
    const tag = el?.tagName
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      Boolean(el?.isContentEditable)
    )
  },
  filterItems = (item_li, query) => {
    const tok_li = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (tok_li.length === 0) return item_li
    return item_li.filter(([name, brief]) => {
      const hay = (String(name || '') + ' ' + String(brief || '')).toLowerCase()
      return tok_li.every((tok) => hay.includes(tok))
    })
  }

// Open command-palette search modal using Box + Scroll + Card
export const searchOpen = (pop_dom, listGet, onPick, onClose) =>
  Box(
    (card, boxClose) => {
      const root = $div(C_ROOT),
        head = $div(C_HEAD),
        ico = $span(C_ICO),
        ipt = $new('input', C_IPT),
        clr = $b(C_CLR + ' ' + C_HIDE),
        clr_ico = $span(C_TRIG_ICO),
        empty_el = $div(C_EMPTY)

      $attr(ipt, 'type', 'search')
      $attr(ipt, 'autocomplete', 'off')
      $attr(clr, 'role', 'button')
      $attr(clr, 'tabindex', '0')
      $add(clr, clr_ico)
      $add(head, ico, ipt, clr)
      $add(root, head)
      $add(card, root)

      const [inner, un_scroll, sync] = Scroll(root, 'v', C_LIST),
        [setList, un_card, setActive] = Card(inner, [], (item) => {
          onPick?.(item)
          boxClose()
        })

      $add(inner, empty_el)

      let active = true,
        all_li = [],
        shown_li = [],
        active_idx = -1,
        query = ''

      const render = () => {
          shown_li = filterItems(all_li, query)
          active_idx = shown_li.length > 0 ? 0 : -1
          setList(shown_li)
          if (active_idx >= 0) setActive(active_idx)
          $cls(clr, query ? C_CLR : C_CLR + ' ' + C_HIDE)
          $cls(empty_el, shown_li.length > 0 ? C_EMPTY + ' ' + C_HIDE : C_EMPTY)
          sync()
        },
        load = async () => {
          const raw =
            typeof listGet === 'function' ? await listGet() : listGet || []
          if (!active) return
          all_li = Array.isArray(raw) ? raw : []
          render()
        },
        un_i18n = $i18n((placeholder, empty) => {
          $attr(ipt, 'placeholder', placeholder)
          $txt(empty_el, empty)
        }),
        un_input = $on(ipt, 'input', () => {
          query = ipt.value || ''
          render()
        }),
        un_clr = $on(clr, 'tap', () => {
          query = ''
          ipt.value = ''
          render()
          ipt.focus?.()
        }),
        un_key = $on(ipt, 'keydown', (e) => {
          if (e.key === 'ArrowDown' && shown_li.length > 0) {
            e.preventDefault?.()
            active_idx = (active_idx + 1) % shown_li.length
            setActive(active_idx)
            return
          }
          if (e.key === 'ArrowUp' && shown_li.length > 0) {
            e.preventDefault?.()
            active_idx = (active_idx - 1 + shown_li.length) % shown_li.length
            setActive(active_idx)
            return
          }
          if (e.key === 'Enter' && shown_li.length > 0) {
            e.preventDefault?.()
            const picked = shown_li[active_idx >= 0 ? active_idx : 0]
            if (picked) {
              onPick?.(picked)
              boxClose()
            }
          }
        })

      load()
      queueMicrotask(() => ipt.focus?.())

      return () => {
        active = false
        un_i18n()
        un_input()
        un_clr()
        un_key()
        un_card()
        un_scroll()
      }
    },
    pop_dom,
    C_BOX,
    onClose
  )

// Mount circular frosted-glass Search button with Pop tooltip and global / or Cmd+K shortcut
export default (dom, listGet, pop_dom, onPick) => {
  const doc = globalThis.document
  let active_close = null,
    mounted = true,
    btn = null,
    tip_el = null

  const openPop = () => {
      if (active_close) return
      active_close = searchOpen(pop_dom, listGet, onPick, () => {
        active_close = null
      })
    },
    [, un_pop] = Pop(
      dom,
      (trig) => {
        btn = $b(C_TRIG)
        const ico = $span(C_TRIG_ICO)
        $attr(btn, 'role', 'button')
        $attr(btn, 'tabindex', '0')
        $add(btn, ico)
        $add(trig, btn)
      },
      (tip) => {
        tip_el = tip
      },
      'bottom'
    ),
    un_i18n = $i18n((search) => {
      if (btn) {
        $attr(btn, 'aria-label', search)
        $attr(btn, 'title', search)
      }
      if (tip_el) $txt(tip_el, search + '  /')
    }),
    un_tap = $on(btn, 'tap', openPop),
    un_key = $on(btn, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault?.()
        openPop()
      }
    }),
    onGlobalKey = (e) => {
      if (active_close) return
      const key = e.key || '',
        is_slash = key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey,
        is_cmd_k = (e.metaKey || e.ctrlKey) && key.toLowerCase() === 'k'
      if ((is_slash && !isEditable(e.target)) || is_cmd_k) {
        e.preventDefault?.()
        openPop()
      }
    }

  doc?.addEventListener?.('keydown', onGlobalKey)

  return () => {
    if (!mounted) return
    mounted = false
    active_close?.()
    doc?.removeEventListener?.('keydown', onGlobalKey)
    un_i18n()
    un_tap()
    un_key()
    un_pop()
  }
}

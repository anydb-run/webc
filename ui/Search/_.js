import './_.styl'
import '../Btn/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $new,
  $on,
  $span,
  $toggle,
  $txt
} from '@webc.site/web'
import { $i18n, onLang } from '@webc.site/i18n'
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
export const searchOpen = (pop_dom, source, onPick, onClose, onPushSub) =>
  Box(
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

      const [inner, un_scroll, sync] = Scroll(root, 'v', C_LIST),
        [setList, un_card, setActive] = Card(inner, [], (item) => {
          onPick?.(item)
          boxClose()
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
        un_push = onPushSub?.((next_source) => {
          cur_source = next_source
          load(cur_lang)
        }),
        un_lang = onLang((lang) => load(lang)),
        un_i18n = $i18n((placeholder, empty) => {
          $attr(ipt, 'placeholder', placeholder)
          $txt(empty_el, empty)
        }),
        un_input = $on(ipt, 'input', (e) => {
          query = e?.detail?.value ?? ipt.value ?? ''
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
        }),
        focusSoon = async () => {
          await Promise.resolve()
          ipt.focus?.()
        }

      void focusSoon()

      return () => {
        active = false
        un_push?.()
        un_lang()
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

// Mount circular Search button with Pop tooltip, / or Cmd+K shortcut, and return [setList, unmount]
export default (dom, source, pop_dom, onPick) => {
  const doc = globalThis.document
  let cur_source = source,
    active_close = null,
    push_fn = null,
    mounted = true,
    btn = null,
    tip_el = null

  const openPop = () => {
      if (active_close) return
      active_close = searchOpen(
        pop_dom,
        (lang) =>
          typeof cur_source === 'function' ? cur_source(lang) : cur_source,
        onPick,
        () => {
          active_close = null
          push_fn = null
        },
        (fn) => {
          push_fn = fn
          return () => {
            if (push_fn === fn) push_fn = null
          }
        }
      )
    },
    setList = (next_source) => {
      cur_source = next_source
      push_fn?.(next_source)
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
    ac = new AbortController(),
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

  doc?.addEventListener?.('keydown', onGlobalKey, { signal: ac.signal })

  const unmount = () => {
    if (!mounted) return
    mounted = false
    active_close?.()
    ac.abort()
    un_i18n()
    un_tap()
    un_pop()
  }

  return [setList, unmount]
}

import './_.styl'
import { $find, $get, $toggle, $un } from '../dom/_.js'
import Menu from '../Menu/_.js'
import scrollSpy, { spyScan } from '../scrollSpy/_.js'

const C_ACTIVE = 'A',
  C_TOC = 'Toc',
  C_ITEM = 'MenuItem',
  collectItems = (root) =>
    typeof root?.querySelectorAll === 'function'
      ? [...root.querySelectorAll('.' + C_ITEM)]
      : $find(root, C_ITEM),
  idFromHref = (raw_href = '') => {
    if (!raw_href.startsWith('#')) return ''
    const raw_id = raw_href.slice(1)
    try {
      return decodeURIComponent(raw_id)
    } catch {
      return raw_id
    }
  },
  normalizeItems = (src) => {
    if (Array.isArray(src)) {
      return src.map(([label, id_or_el = '', level = 2, el = null]) => {
        const is_str = typeof id_or_el === 'string',
          id = is_str ? id_or_el.replace(/^#/, '') : ''
        return [id, label, level, el || (is_str ? id : id_or_el)]
      })
    }
    if (src?.querySelectorAll) return spyScan(src)
    return []
  }

// Bind scroll-spy highlighting onto a pre-rendered SSG .Menu.Toc panel
export const tocHydrate = (
  root,
  { scroll_view = globalThis.window, offset = 110 } = {}
) => {
  if (!root || !scroll_view) return () => {}
  const doc = globalThis.document,
    pair_li = []

  collectItems(root).forEach((a) => {
    const href = $get(a, 'href'),
      id = idFromHref(href),
      target = id
        ? doc?.getElementById?.(id) || doc?.getElementById?.(href.slice(1))
        : null
    if (target) pair_li.push([a, target])
  })

  if (pair_li.length === 0) return () => {}
  return scrollSpy(
    pair_li.map(([, target]) => target),
    (idx) => {
      const cur = pair_li[idx]?.[0] || null
      pair_li.forEach(([a]) => $toggle(a, C_ACTIVE, a === cur))
    },
    { scroll_view, offset }
  )
}

// Mount floating frosted-glass Table of Contents synced via scrollSpy and return [setSource, setTitle, unmount]
export default (
  dom,
  title = '',
  src = [],
  { scroll_view = globalThis.window, offset = 110 } = {}
) => {
  let target_li = [],
    un_spy = () => {}

  const {
    setItems: setMenuItems,
    setActive,
    setTitle,
    unmount: un_menu
  } = Menu(dom, title, [], {
    onPick: (_href, idx) => {
      const t = target_li[idx],
        doc = globalThis.document,
        el = typeof t === 'string' ? doc?.getElementById?.(t) : t
      setActive(idx)
      el?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
    },
    cls: C_TOC
  })

  const setSource = (next_src = []) => {
    un_spy()
    const entry_li = normalizeItems(next_src)
    target_li = entry_li.map(([, , , target]) => target)
    setMenuItems(
      entry_li.map(([id, label, level], idx) => [
        label,
        id ? '#' + id : '',
        idx === 0,
        level
      ])
    )
    un_spy = scrollSpy(target_li, setActive, { scroll_view, offset })
  }

  setSource(src)

  return [setSource, setTitle, $un([() => un_spy(), un_menu])]
}

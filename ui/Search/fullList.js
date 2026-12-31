import './fullList.styl'
import {
  $ins,
  $attr,
  $div,
  $on,
  $toggle,
  $trimChildren,
  $un
} from '../dom/_.js'
import { cycleIndex, horizontalStep, verticalStep } from '../key/_.js'
import { highlightClear, highlightPreview } from '../Highlight/_.js'
import Scroll, { scrollView } from '../Scroll/_.js'
import VirtualList from '../VirtualList/_.js'
import rowRender from './rowRender.js'
import { rowAppend, TITLE, LINE, MORE, FOLD, PREVIEW, STEP } from './row.js'

let seq = 0

const MODAL_HL = 'search-modal-hit',
  ESTIMATE = 42,
  sameRow = (a, b) =>
    a.group.out === b.group.out &&
    a.kind === b.kind &&
    (a.kind !== LINE || a.hit.line.index === b.hit.line.index)

export default (root, input, pick, badgeOf, actionLabel, onSummary) => {
  const [inner, sync, un_scroll] = Scroll(root, 'v', 'SearchList'),
    view = scrollView(inner),
    list = $div('FullSearchHits'),
    shown = new Map(),
    group_li = [],
    row_li = [],
    mounted = new WeakMap()
  list.id = 'SearchList' + ++seq
  $attr(input, 'aria-controls', list.id)
  $ins(inner, list)
  let pattern,
    lines = 0,
    active = -1,
    start = 0
  const mark = () => {
      const btn_li = list.children
      for (let i = 0; i < btn_li.length; ++i)
        $toggle(btn_li[i], 'A', start + i === active)
      $attr(input, 'aria-activedescendant', btn_li[active - start]?.id)
    },
    render = (from, to) => {
      const { children } = list,
        focused = mounted.get(document.activeElement)
      let changed = start !== from || children.length !== to - from,
        next_focus
      // Keep overlapping buttons mounted, including between pointerdown and click.
      for (let i = start; i < from && list.firstChild; ++i)
        list.firstChild.remove()
      for (let i = from; i < to; ++i) {
        const row = row_li[i],
          prev = children[i - from],
          old = mounted.get(prev)
        // An arriving group outside this window leaves the visible nodes intact.
        if (
          i >= start &&
          old?.group === row.group &&
          sameRow(old, row) &&
          old.size === row.size
        )
          continue
        const btn = rowRender(row, badgeOf, actionLabel)
        btn.id = list.id + '-' + i
        mounted.set(btn, row)
        if (focused && sameRow(row, focused)) next_focus = btn
        if (prev && i >= start) prev.replaceWith(btn)
        else $ins(list, btn, prev)
        changed = true
      }
      start = from
      $trimChildren(list, to - from)
      if (focused && !mounted.has(document.activeElement))
        (next_focus ?? input).focus({ preventScroll: true })
      mark()
      if (!changed) return
      if (pattern)
        highlightPreview(
          list.querySelectorAll('.HitTitle,.HitPath,.HitSection,.HitSnippet'),
          pattern,
          MODAL_HL
        )
      else highlightClear(MODAL_HL)
    },
    vlist = VirtualList(view, list, ESTIMATE, render),
    select = (idx) => {
      active = idx
      vlist.reveal(idx)
      mark()
    },
    refresh = (reset) => {
      vlist.init(row_li.length, reset)
      sync()
    },
    expand = (row, more) => {
      const { group } = row,
        { out, hit_li } = group,
        size = shown.get(out) ?? PREVIEW
      if (more) {
        if (size >= hit_li.length) return
        shown.set(out, size + STEP)
      } else {
        if (size === PREVIEW) return
        shown.delete(out)
      }
      row_li.length = 0
      rowAppend(row_li, group_li, shown)
      refresh(false)
      const first = row_li.findIndex(
        (item) => item.kind === TITLE && item.group === group
      )
      select(more ? first + 1 + size : first)
      input.focus({ preventScroll: true })
    },
    activate = (row) => {
      const { kind, group, hit } = row
      if (kind === MORE || kind === FOLD) return expand(row, kind === MORE)
      const { out, title } = group
      if (kind === TITLE) return pick({ out, title })
      const { slug, heading, index } = hit.line
      pick({ out, title, slug, heading, index })
    },
    onKey = (event) => {
      if (!row_li.length || event.isComposing || event.defaultPrevented) return
      if (event.key === 'Enter') {
        event.preventDefault()
        const [first] = row_li
        return activate(
          active >= 0
            ? row_li[active]
            : row_li[
                first.group.title_hit || !first.group.hit_li.length ? 0 : 1
              ]
        )
      }
      const delta = verticalStep(event)
      if (delta) return select(cycleIndex(active, delta, row_li.length))
      if (
        active < 0 ||
        event.shiftKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      )
        return
      const direction = horizontalStep(event, root)
      if (direction) expand(row_li[active], direction > 0)
    },
    add = (items) => {
      for (const group of items) {
        group_li.push(group)
        lines += group.hit_li.length
      }
      onSummary(group_li.length, lines)
      rowAppend(row_li, items, shown)
    },
    reset = (items, next_pattern) => {
      active = -1
      shown.clear()
      pattern = next_pattern
      lines = group_li.length = row_li.length = 0
      add(items)
      refresh(true)
    },
    append = (items) => {
      add(items)
      refresh(false)
    },
    un_focus = $on(list, 'focusin', () => {
      if (active < 0) return
      active = -1
      mark()
    }),
    un_pick = $on(list, 'tap', (event) => {
      const row = mounted.get(event.target.closest('.FullSearchHit'))
      if (row) activate(row)
    })

  return [
    reset,
    append,
    onKey,
    $un([
      un_focus,
      un_pick,
      vlist.unmount,
      un_scroll,
      () => highlightClear(MODAL_HL)
    ])
  ]
}

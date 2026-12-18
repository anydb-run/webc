import { verticalStep } from '../key/_.js'
import './_.styl'
import { $i18n } from '../$i18n/_.js'
import { $add, $attr, $div, $on, $onEsc, $txt, $unRoot } from '../dom/_.js'
import listMount from './list.js'
import Input, { inputValidity } from '../Input/_.js'
import dropPanel from '../dropPanel/_.js'
import {
  optionIndex,
  matchIndex,
  prepare,
  queryOf,
  searchable
} from './match.js'

const EMPTY = searchable(['', ''])
let seq = 0

export default (dom, onChange, anchor) => {
  const root = $div('SelectSearch InputGroup'),
    [input, label, drop] = Input(root),
    menu = $div('SelectSearchList LgPanel'),
    note = $div('SelectSearchEmpty LgOption'),
    list = listMount(menu, input, note, (item) => {
      choose(item, true)
      input.select()
    }),
    target = anchor ?? root,
    panel = dropPanel(root, input, menu, target),
    id = 'SelectSearch' + ++seq
  let item_li = [],
    index = new Map(),
    results,
    exact,
    selected = EMPTY,
    term = null,
    title

  const getVal = () => selected[0],
    isEditing = () => term !== null,
    caption = (show) => {
      const [, name, meta] = selected,
        editing = isEditing()
      label(!editing && meta ? name : title)
      $attr(input, 'aria-label', name ? title + ' · ' + name : title)
      if (!editing) input.value = meta || name
      inputValidity(input, editing ? note.textContent : '', show)
    },
    locate = (size) => {
      if (!term) return index.get(getVal())
      const idx = matchIndex(results.at, size, selected, term)
      exact = idx < 0 ? undefined : results.at(idx)
      return idx
    },
    render = () => {
      const size = results.filter(term || ''),
        idx = locate(size)
      list.render(results.at, size, selected)
      menu.style.width = target.getBoundingClientRect().width + 'px'
      panel.open()
      list.position(idx)
    },
    init = (name, next_li, value = getVal()) => {
      title = name
      ;[item_li, index] = prepare(next_li)
      results = optionIndex(item_li)
      exact = undefined
      input.disabled = !item_li.length
      if (item_li.length) {
        selected = item_li[index.get(value) ?? 0]
      } else {
        selected = EMPTY
        term = null
        panel.close()
      }
      $attr(menu, 'aria-label', title)
      caption()
      if (panel.isOpen()) render()
      else if (term) locate(results.filter(term))
    },
    choose = (item, notify) => {
      const changed = selected !== item
      selected = item
      term = null
      panel.close()
      caption()
      if (notify && changed) onChange?.(getVal())
    },
    setVal = (value, notify = false) => {
      const item = item_li[index.get(value)]
      if (item) choose(item, notify)
    },
    finish = () => {
      if (!isEditing()) return panel.close()
      if (term && exact) return choose(exact, true)
      panel.close()
      caption(true)
    },
    open = () => {
      if (!panel.isOpen()) render()
      input.select()
    },
    keydown = (event) => {
      if (event.isComposing) return
      const { key } = event
      if (key === 'Enter' && panel.isOpen()) {
        event.preventDefault()
        list.pick()
        return
      }
      const delta = verticalStep(event)
      if (!delta) return
      if (!panel.isOpen()) return open()
      list.step(delta)
    }
  menu.id = id
  input.disabled = true
  $attr(input, 'role', 'combobox')
  $attr(input, 'aria-autocomplete', 'list')
  $attr(input, 'aria-controls', id)
  $attr(input, 'autocomplete', 'off')
  $attr(menu, 'role', 'listbox')
  $add(root, menu)
  $add(dom, root)
  const unmount = $unRoot(root, [
    drop,
    list.unmount,
    panel.unmount,
    $i18n((empty) => {
      $txt(note, empty)
      if (isEditing()) inputValidity(input, empty)
      if (note.parentNode) panel.position()
    }),
    $on(input, 'focus', open),
    $on(input, 'tap', () => {
      if (!panel.isOpen()) render()
      // The browser can collapse a previous selection after click.
      requestAnimationFrame(() => {
        if (document.activeElement === input && !isEditing()) input.select()
      })
    }),
    $on(input, 'input', () => {
      const next = queryOf(input.value)
      if (term === next && panel.isOpen()) return
      term = next
      caption(false)
      render()
    }),
    $on(input, 'keydown', keydown),
    $onEsc(input, () => choose(selected, false), panel.isOpen),
    $on(input, 'blur', finish)
  ])
  return { input, init, getVal, isEditing, setVal, unmount }
}

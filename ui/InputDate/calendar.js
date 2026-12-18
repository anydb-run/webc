import { horizontalStep, verticalStep } from '../key/_.js'
import { onOption } from '../dom/choice.js'
import { LANG } from '../$i18n/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $iconBtn,
  $label,
  $on,
  $span,
  $toggle,
  $txt,
  $un
} from '../dom/_.js'
import {
  DAY,
  MONTH,
  YEAR,
  dateAt,
  dateOf,
  keyOf,
  pageStart,
  pageStep,
  shift,
  today
} from './date.js'

const format = (options) =>
    new Intl.DateTimeFormat(LANG, {
      timeZone: 'UTC',
      calendar: 'gregory',
      numberingSystem: 'latn',
      ...options
    }).format,
  inBounds = (date) =>
    date.getUTCFullYear() >= 1 && date.getUTCFullYear() <= 9999

export default (menu, panel, unit, pick) => {
  const head = $div('DateHead'),
    prev = $iconBtn('BtnIco DatePrev'),
    next = $iconBtn('BtnIco DateNext'),
    title = $div('DateTitle'),
    year = $btn('DateYear'),
    month = $btn('DateMonth'),
    range = $span('DateRange'),
    week = $div('DateWeek'),
    grid = $div('DateGrid'),
    foot = $div('DateFoot'),
    clear = $btn('DateClear'),
    now = $btn('DateNow'),
    weekday_li = Array.from({ length: 7 }, () => $span()),
    cell_li = Array.from({ length: unit === DAY ? 42 : 12 }, () =>
      $btn('DateCell')
    )

  let cursor, selected, view, yearText, monthText, dateText

  const render = (focus = false) => {
      const start = pageStart(cursor, view),
        key = keyOf(cursor, view),
        current = keyOf(today(), view),
        chosen = selected.slice(0, view),
        daily = view === DAY
      year.hidden = view === YEAR
      month.hidden = week.hidden = !daily
      range.hidden = view !== YEAR
      $txt(year, yearText(cursor))
      $txt(month, monthText(cursor))
      $txt(
        range,
        start.getUTCFullYear() +
          ' – ' +
          Math.min(9999, start.getUTCFullYear() + 11)
      )
      prev.disabled = !inBounds(pageStep(cursor, view, -1))
      next.disabled = !inBounds(pageStep(cursor, view, 1))
      $toggle(grid, 'Days', daily)
      let active
      cell_li.forEach((cell, i) => {
        cell.hidden = !daily && i >= 12
        if (cell.hidden) return
        const date = shift(start, view, i)
        cell.disabled = !inBounds(date)
        if (cell.disabled) {
          $txt(cell, '')
          $attr(cell, 'aria-label', null)
          cell.tabIndex = -1
          return
        }
        const value = keyOf(date, view),
          text = daily
            ? date.getUTCDate()
            : view === MONTH
              ? monthText(date)
              : date.getUTCFullYear()
        $txt(cell, text)
        $attr(cell, 'aria-label', daily ? dateText(date) : text)
        $attr(cell, 'aria-pressed', String(value === chosen))
        $attr(cell, 'aria-current', value === current ? 'date' : null)
        $toggle(
          cell,
          'Outside',
          daily && date.getUTCMonth() !== cursor.getUTCMonth()
        )
        cell.tabIndex = key === value ? 0 : -1
        if (!cell.tabIndex) active = cell
      })
      panel.open()
      if (focus) active.focus({ preventScroll: true })
    },
    navigate = (date, level, focus = true) => {
      if (!inBounds(date)) return
      cursor = date
      view = level
      render(focus)
    },
    select = (idx) => {
      const date = shift(pageStart(cursor, view), view, idx)
      if (view === unit) return pick(keyOf(date, unit))
      navigate(date, view === YEAR ? MONTH : DAY)
    },
    open = (value) => {
      selected = value
      cursor = value ? dateOf(value) : today()
      view = unit
      render(true)
    },
    init = (back, forward, reset, current) => {
      yearText = format({ year: 'numeric' })
      monthText = format({ month: 'short' })
      dateText = format({ dateStyle: 'full' })
      const weekday = format({ weekday: 'narrow' })
      weekday_li.forEach((el, i) => $txt(el, weekday(dateAt(2024, 1, i + 1))))
      $label(prev, back)
      $label(next, forward)
      $txt(clear, reset)
      $txt(now, current)
      if (panel.isOpen()) render()
    }

  $attr(title, 'aria-live', 'polite')
  $attr(week, 'aria-hidden', 'true')
  $add(title, year, month, range)
  $add(head, prev, title, next)
  $add(week, ...weekday_li)
  $add(grid, ...cell_li)
  $add(foot, clear, now)
  $add(menu, head, week, grid, foot)
  const unmount = $un([
    onOption(grid, select),
    $on(prev, 'tap', () => navigate(pageStep(cursor, view, -1), view, false)),
    $on(next, 'tap', () => navigate(pageStep(cursor, view, 1), view, false)),
    $on(year, 'tap', () => navigate(cursor, YEAR)),
    $on(month, 'tap', () => navigate(cursor, MONTH)),
    $on(clear, 'tap', () => pick('')),
    $on(now, 'tap', () => pick(keyOf(today(), unit))),
    $on(grid, 'keydown', (e) => {
      if (e.isComposing) return
      if (e.key === 'PageUp' || e.key === 'PageDown') {
        e.preventDefault()
        navigate(pageStep(cursor, view, e.key === 'PageUp' ? -1 : 1), view)
        return
      }
      const cols = view === DAY ? 7 : 3,
        delta = verticalStep(e) * cols || horizontalStep(e, grid)
      if (delta) navigate(shift(cursor, view, delta), view)
    })
  ])
  return [init, open, unmount]
}

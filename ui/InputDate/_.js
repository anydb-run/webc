import './_.styl'
import '../Btn/_.js'
import { $i18n } from '../$i18n/_.js'
import { $add, $attr, $div, $label, $on, $unRoot } from '../dom/_.js'
import { inputValidity } from '../Input/_.js'
import inputAction from '../Input/action.js'
import dropPanel from '../dropPanel/_.js'
import calendar from './calendar.js'
import { DAY, MONTH, YEAR, normalize } from './date.js'

const mount = (unit, dom, onChange) => {
  const root = $div('InputDate'),
    {
      input,
      init: label,
      unmount: drop,
      row,
      button: trigger
    } = inputAction(root, 'DateTrigger'),
    menu = $div('LgPanel DatePanel'),
    panel = dropPanel(row, trigger, menu, row),
    hint = 'YYYY-MM-DD'.slice(0, unit)
  let value = '',
    invalid = '',
    labels = [],
    initCalendar,
    open,
    un_calendar

  const init = (name) => {
      label(name, hint)
      $attr(menu, 'aria-label', name)
    },
    validate = (show, bad = normalize(input.value, unit) === null) =>
      inputValidity(input, bad ? invalid : '', show),
    setVal = (text, notify = false) => {
      const next = normalize(text, unit)
      if (next === null) return false
      const changed = next !== value
      value = input.value = next
      validate(false, false)
      panel.close()
      if (notify && changed) onChange?.(value)
      return true
    },
    commit = () => {
      if (!setVal(input.value, true)) validate(true, true)
    },
    pick = (next) => {
      panel.dismiss()
      setVal(next, true)
    },
    show = () => {
      if (input.disabled || input.readOnly) return
      input.blur()
      if (!open) {
        ;[initCalendar, open, un_calendar] = calendar(menu, panel, unit, pick)
        initCalendar(...labels)
      }
      open(value)
    },
    unmount = $unRoot(root, [
      drop,
      () => un_calendar?.(),
      panel.unmount,
      $i18n(
        (
          choose,
          previous,
          next,
          clear,
          today_label,
          this_month,
          this_year,
          invalid_date
        ) => {
          $label(trigger, choose)
          invalid = invalid_date(hint)
          validate()
          const now =
            unit === DAY ? today_label : unit === MONTH ? this_month : this_year
          labels = [previous, next, clear, now]
          initCalendar?.(...labels)
        }
      ),
      $on(trigger, 'tap', () => (panel.isOpen() ? panel.close() : show())),
      $on(input, 'focus', panel.close),
      $on(input, 'input', () => validate(false)),
      $on(input, 'blur', commit),
      $on(input, 'keydown', (e) => {
        if (e.isComposing) return
        if (e.key === 'Enter') {
          e.preventDefault()
          commit()
        } else if (e.key === 'ArrowDown') {
          e.preventDefault()
          show()
        } else if (e.key === 'Escape') {
          e.preventDefault()
          setVal(value)
        }
      })
    ])

  $attr(input, 'inputmode', 'numeric')
  $attr(input, 'autocomplete', 'off')
  $attr(input, 'dir', 'ltr')
  $attr(trigger, 'aria-haspopup', 'dialog')
  $attr(menu, 'role', 'dialog')
  $add(row, menu)
  $add(dom, root)
  return { input, init, setVal, getVal: () => value, unmount }
}

export const InputMonth = /*#__PURE__*/ mount.bind(null, MONTH),
  InputYear = /*#__PURE__*/ mount.bind(null, YEAR)

export default /*#__PURE__*/ mount.bind(null, DAY)

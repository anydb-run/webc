import './_.styl'
import { $i18n } from '../$i18n/_.js'
import {
  $add,
  $attr,
  $div,
  $iconBtn,
  $label,
  $new,
  $on,
  $toggle,
  $un,
  $unRoot
} from '../dom/_.js'
import Input, { inputRequired } from '../Input/_.js'
import { editLine } from '../EditRow/_.js'
import submitBind from '../EditRow/submit.js'

export default (dom, value, save, onSaved, autocomplete = 'off') => {
  let name,
    rejection,
    update,
    close,
    closed = false
  const row = editLine(dom, () => start()),
    init = (title, invalid) => {
      name = title
      rejection = invalid
      row.init(title, value)
      update?.()
    },
    start = () => {
      if (closed || close) return
      const form = $new('form', 'EditForm InlineForm InputStack'),
        group = $div('InputRow InputGroup'),
        [input, label, drop] = Input(group, value, 'text', 'Sm'),
        cancel = $iconBtn('BtnIco EditCancel'),
        accept = $iconBtn('BtnIco EditSave'),
        finish = () => {
          close()
          close = update = undefined
          row.trigger.focus({ preventScroll: true })
        },
        submit = async () => {
          const next = input.value.trim()
          if (next === value) return value
          return next && (await save(next)) === 1 ? next : null
        },
        saved = (next) => {
          const changed = next !== value
          value = next
          if (!closed) {
            row.init(name, value)
            finish()
          }
          if (changed) onSaved?.(value)
        }
      inputRequired(input)
      $attr(input, 'autocomplete', autocomplete)
      $add(group, cancel, accept)
      $add(form, group)
      $add(row.root, form)
      const binding = submitBind(form, input, accept, submit, saved, finish)
      update = () => {
        label(name)
        binding.init(rejection)
      }
      close = $unRoot(form, [
        drop,
        binding.unmount,
        $on(cancel, 'tap', binding.cancel),
        $i18n((cancel_edit) => $label(cancel, cancel_edit))
      ])
      update()
      input.focus()
      input.select()
    }
  $toggle(row.root, 'InlineEdit', true)
  return [
    init,
    start,
    $un(
      [row.unmount, $on(row.line, 'dblclick', start), () => close?.()],
      () => {
        closed = true
      }
    )
  ]
}

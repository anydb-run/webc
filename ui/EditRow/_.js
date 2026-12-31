import './_.styl'
import '../Btn/_.js'
import '../Load/_.js'
import { $i18n } from '../$i18n/_.js'
import {
  $add,
  $attr,
  $clear,
  $div,
  $iconBtn,
  $new,
  $on,
  $span,
  $txt,
  $un,
  $unClear,
  $unPush,
  $unRoot
} from '../dom/_.js'
import { actionBar, actionBtn, actionLabel, mainBtn } from '../dom/action.js'
import { popButton } from '../Pop/_.js'
import submitBind from './submit.js'

// A row has two independent slots: leading media and secondary text.
export const editLine = (dom, onEdit, pos = 'start') => {
    const root = $div('EditRow'),
      line = $div('EditLine'),
      leading = $div('EditLeading'),
      info = $div('EditInfo'),
      label = $span('EditLabel'),
      current = $div('EditValue'),
      trigger = $iconBtn('BtnIco EditStart'),
      sync = () => {
        if (action || (editLabel && name)) hint(action || editLabel(name))
      },
      init = (title, value = '', button) => {
        name = title
        action = button
        $txt(label, title)
        $txt(current, value)
        sync()
      }
    let editLabel, name, action
    $attr(current, 'dir', 'auto')
    $add(info, label, current)
    $add(line, leading, info)
    $add(root, line)
    $add(dom, root)
    const [hint, drop] = popButton(line, trigger, onEdit, pos, 'EditPop'),
      unmount = $unRoot(root, [
        drop,
        $i18n((edit_field) => {
          editLabel = edit_field
          sync()
        })
      ])
    return { root, line, leading, info, current, trigger, init, unmount }
  },
  editForm = (dom, editor, value, onSaved, onCancel) => {
    const form = $new('form', 'EditForm InputStack'),
      bar = actionBar('EditActions'),
      cancel = actionBtn('EditCancel'),
      save = mainBtn('EditSave'),
      label = actionLabel(save)
    $add(dom, form)
    const [input, submit, drop] = editor(form, value, save),
      binding = submitBind(form, input, save, submit, onSaved, onCancel)
    $add(bar, cancel, save)
    $add(form, bar)
    input.focus()
    return [
      binding.init,
      $unRoot(form, [
        drop,
        binding.unmount,
        $on(cancel, 'tap', binding.cancel),
        $i18n((save_action, cancel_action) => {
          $txt(label, save_action)
          $txt(cancel, cancel_action)
        })
      ])
    ]
  }

// The expandable variant is kept for editors that need room below a summary.
export default (dom, value, editor, onSaved, render = $txt) => {
  const view_li = [],
    row = editLine(dom, () => start()),
    display = () => {
      $unClear(view_li)
      $clear(row.current)
      if (value) $unPush(view_li, render(row.current, value))
    },
    init = (title, invalid, action) => {
      rejection = invalid
      row.init(title, '', action)
      display()
      relabel?.(invalid)
    },
    finish = () => {
      drop()
      drop = relabel = undefined
      origin.focus({ preventScroll: true })
    },
    saved = (next) => {
      if (!closed) {
        value = next
        display()
        finish()
      }
      onSaved?.(next)
    },
    start = (trigger = row.trigger) => {
      if (drop || closed) return
      origin = trigger
      ;[relabel, drop] = editForm(row.root, editor, value, saved, finish)
      relabel(rejection)
    }
  let drop,
    relabel,
    rejection,
    origin,
    closed = false
  display()
  return [
    init,
    start,
    $un([row.unmount, () => $unClear(view_li), () => drop?.()], () => {
      closed = true
    })
  ]
}

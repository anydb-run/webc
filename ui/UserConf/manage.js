import { $i18n } from '../$i18n/_.js'
import { $add, $div, $on, $txt, $un } from '../dom/_.js'
import { addBtn } from '../dom/action.js'
import request from '../dom/request.js'
import { confirmOpen } from '../Confirm/_.js'
import { errorBox } from '../Input/_.js'
import { editLine } from '../EditRow/_.js'
import ManageList from '../ManageList/_.js'
import { contactPromote, contactRemove } from './contact.js'

export default (
  body,
  setTitle,
  labels,
  uid,
  item_li,
  promote,
  remove,
  commit,
  edit
) => {
  const group = $div('ContactList'),
    error = errorBox('ContactError'),
    add = addBtn('ContactAdd'),
    update = async (trigger, call, value, change) => {
      if (body.inert || closed) return
      $txt(error, '')
      const result = await request(body, call, [uid, value], trigger)
      if (result === 1) {
        item_li = change(item_li, value)
        commit(item_li)
        if (!closed) render()
      } else if (!closed) $txt(error, failed)
    },
    makePrimary = (value, trigger) =>
      update(trigger, promote, value, contactPromote),
    forget = async (value, trigger) => {
      if (dismiss || body.inert) return
      const [result, init, close] = confirmOpen(confirm_label, value)
      dismiss = close
      relabel = () => init(confirm_label, value)
      const accepted = await result
      dismiss = relabel = undefined
      if (accepted) await update(trigger, remove, value, contactRemove)
    },
    render = () => {
      drop?.()
      drop = ManageList(
        group,
        item_li,
        ([, main]) => Number(main),
        ([value, main], { row, menu, un_li }) => {
          const line = editLine(row, () => edit(value)),
            menuInit =
              !main &&
              menu([
                [makePrimary.bind(null, value)],
                [forget.bind(null, value), 'ManageDanger']
              ])
          un_li.push(
            line.unmount,
            labels((title, caption, action) => {
              line.init(main ? caption : title, value)
              if (menuInit) menuInit(value, [action, remove_text])
            })
          )
        }
      )
    }
  let drop,
    confirm_label,
    failed,
    dismiss,
    relabel,
    remove_text,
    closed = false
  $add(body, group, error, add)
  const off = $i18n((remove_item, remove_confirm, change_failed) => {
    remove_text = remove_item
    confirm_label = remove_confirm
    failed = change_failed
    if (error.textContent) $txt(error, failed)
    relabel?.()
  })
  render()
  return $un(
    [
      off,
      labels((title, _, __, action) => {
        setTitle(title)
        $txt(add, action)
      }),
      $on(add, 'tap', () => edit()),
      () => dismiss?.(),
      () => drop()
    ],
    () => {
      closed = true
    }
  )
}

import { $i18n } from '../$i18n/_.js'
import { $un } from '../dom/_.js'
import { loadCached, loadDefault, loadGroup } from '../preload/_.js'
import skeleton from '../Load/skeleton.js'
import { lazyView } from '../lazyMount/_.js'
import { inputRequired } from '../Input/_.js'
import { editLine, editForm } from '../EditRow/_.js'
import { contactSave } from './contact.js'

const loadManage = /*#__PURE__*/ loadDefault(() => import('./manage.js')),
  loadCode = /*#__PURE__*/ loadCached(
    async () => (await import('../InputCode/_.js')).init
  ),
  editorNew = (target, initCode, send, save, uid) => {
    const codeMount = initCode(send.bind(null, uid))
    return (form, previous) => {
      const [input, read, drop] = target(form),
        [code, init, un_code] = codeMount(form, input, read),
        submit = async () => {
          const next = read(),
            token = code.value.trim()
          if (!next || !token) return null
          return (await save(uid, previous, next, token)) === 1 ? next : null
        }
      inputRequired(input)
      inputRequired(code)
      return [
        input,
        submit,
        $un([drop, un_code, $i18n((verify_code) => init(verify_code))])
      ]
    }
  }

export default (
  loadTarget,
  labels,
  send,
  save,
  promote,
  remove,
  dom,
  item_li,
  uid,
  changed,
  open
) => {
  // Only the module is shared. Cooldowns belong to this contact editor.
  let editor
  const loadEditor = loadGroup([loadTarget, loadCode]),
    primary = item_li.find(([, main]) => main),
    commit = (next_li) => {
      item_li = next_li
      changed(next_li)
    },
    manage = () =>
      open((body, setTitle) =>
        lazyView(body, loadManage, (list) =>
          list(
            body,
            setTitle,
            labels,
            uid,
            item_li,
            promote,
            remove,
            commit,
            edit
          )
        )
      ),
    edit = (previous = '') => {
      const from_list = item_li.length > 0
      open(
        (body, setTitle, back) =>
          lazyView(
            body,
            loadEditor,
            ([target, initCode]) => {
              editor ??= editorNew(target, initCode, send, save, uid)
              const saved = (value) => {
                  commit(contactSave(item_li, previous, value))
                  back()
                },
                [init, drop] = editForm(body, editor, previous, saved, back)
              return $un([
                drop,
                labels((title, _, __, add, invalid, editTitle) => {
                  setTitle(previous ? editTitle(title) : add)
                  init(invalid(title))
                })
              ])
            },
            { pending: skeleton(2, 'SkeletonForm') }
          ),
        from_list ? manage : undefined
      )
    },
    row = editLine(dom, () => (primary ? manage() : edit()))
  return $un([
    row.unmount,
    labels((title, main) => row.init(primary ? main : title, primary?.[0]))
  ])
}

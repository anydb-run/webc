import { $i18n } from '../$i18n/_.js'
import { $attr, $on, $un } from '../dom/_.js'
import { inputValidity } from '../Input/_.js'
import { loadDefault } from '../preload/_.js'
import skeleton from '../Load/skeleton.js'
import { lazyView } from '../lazyMount/_.js'
import { editLine, editForm } from '../EditRow/_.js'

const loadInputPassword = /*#__PURE__*/ loadDefault(
    () => import('../InputPassword/_.js')
  ),
  editor = (InputPassword, save, uid, form, current) => {
    const un_li = [],
      field = (autocomplete) => {
        const [input, init, drop] = InputPassword(form)
        input.required = true
        $attr(input, 'autocomplete', autocomplete)
        un_li.push(drop)
        return [input, init]
      },
      [old, oldLabel] = current ? field('current-password') : [],
      [next, nextLabel] = field('new-password'),
      [repeat, repeatLabel] = field('new-password'),
      validate = () =>
        inputValidity(
          repeat,
          repeat.value && next.value !== repeat.value ? mismatch : ''
        ),
      submit = async () => {
        if ((old && !old.value) || !next.value || next.value !== repeat.value)
          return null
        const result = await save(uid, old?.value ?? '', next.value)
        return result === 1 ? true : null
      }
    let mismatch = ''
    un_li.push(
      $on(next, 'input', validate),
      $on(repeat, 'input', validate),
      $i18n((current_password, new_password, repeat_password, different) => {
        oldLabel?.(current_password)
        nextLabel(new_password)
        repeatLabel(repeat_password)
        mismatch = different
        validate()
      })
    )
    return [old || next, submit, $un(un_li)]
  }

export default (save, dom, has_password, uid, changed, open) => {
  const view = (body, setTitle, back) =>
      lazyView(
        body,
        loadInputPassword,
        (InputPassword) => {
          const [init, drop] = editForm(
            body,
            editor.bind(null, InputPassword, save, uid),
            has_password,
            () => {
              changed(true)
              back()
            },
            back
          )
          return $un([
            drop,
            $i18n((password, invalid_password) => {
              setTitle(password)
              init(invalid_password)
            })
          ])
        },
        { pending: skeleton(has_password ? 3 : 2, 'SkeletonForm') }
      ),
    row = editLine(dom, () => open(view))
  return $un([
    row.unmount,
    $i18n((password) => row.init(password, has_password ? '••••••••' : ''))
  ])
}

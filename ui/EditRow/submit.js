import { $i18n } from '../$i18n/_.js'
import { $add, $label, $on, $onEsc, $txt, $un } from '../dom/_.js'
import { errorBox } from '../Input/_.js'
import request, { FAILED } from '../dom/request.js'

// Detached editors can finish an accepted write, but must not reclaim focus.
export default (form, input, save, submit, onSaved, onCancel) => {
  const error = errorBox('EditError')
  let closed = false,
    rejected,
    failure,
    failed
  const sync = () =>
      $txt(
        error,
        failure ? (failure === FAILED ? failed : rejected || failed) : ''
      ),
    init = (message) => {
      rejected = message
      sync()
    },
    clear = () => {
      failure = undefined
      $txt(error, '')
    },
    cancel = () => {
      if (!form.inert) onCancel()
    },
    send = async (event) => {
      event.preventDefault()
      if (form.inert || save.disabled) return
      clear()
      const value = await request(form, submit, [], save)
      if (value !== FAILED && value != null) return onSaved(value)
      if (closed) return
      failure = value === FAILED ? FAILED : true
      sync()
      input.focus()
    }
  $add(form, error)
  save.type = 'submit'
  const unmount = $un(
    [
      $i18n((save_failed, save_action) => {
        failed = save_failed
        $label(save, save_action)
        sync()
      }),
      $on(form, 'input', clear),
      $on(form, 'submit', send),
      $onEsc(form, cancel)
    ],
    () => {
      closed = true
    }
  )
  return { init, cancel, unmount }
}

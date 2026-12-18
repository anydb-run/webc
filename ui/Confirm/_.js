import './_.styl'
import '../Btn/_.js'
import { $i18n } from '../$i18n/_.js'
import { actionBar } from '../dom/action.js'
import { boxDialog } from '../Box/_.js'
import { $add, $attr, $btn, $div, $new, $on, $rm, $txt, $un } from '../dom/_.js'

let seq = 0

// Share the same content and actions with custom Box layouts.
export const confirmMount = (card, done) => {
    const root = $div('Confirm'),
      text = $div('ConfirmText'),
      heading = $new('h2', 'ConfirmTitle'),
      body = $new('p', 'ConfirmDetail'),
      row = actionBar('ConfirmActions'),
      cancel_btn = $btn('Btn Multiline'),
      accept_btn = $btn('Btn Main Multiline'),
      id = 'Confirm' + ++seq

    let accept_text,
      cancel_text,
      accept_label,
      cancel_label,
      initialized = false

    const labels = () => {
        $txt(accept_btn, accept_label || accept_text)
        $txt(cancel_btn, cancel_label || cancel_text)
      },
      init = (title, detail = '', accept = '', cancel = '') => {
        $txt(heading, title)
        $txt(body, detail)
        $attr(card, 'aria-describedby', detail ? body.id : null)
        accept_label = accept
        cancel_label = cancel
        labels()
        if (!initialized) cancel_btn.focus({ preventScroll: true })
        initialized = true
      }

    heading.id = id
    body.id = id + 'Detail'
    $attr(card, 'aria-labelledby', id)
    $add(text, heading, body)
    $add(row, cancel_btn, accept_btn)
    $add(root, text, row)
    $add(card, root)

    const unmount = $un(
      [
        $i18n((ok, cancel) => {
          accept_text = ok
          cancel_text = cancel
          labels()
        }),
        $on(cancel_btn, 'tap', done.bind(null, false)),
        $on(accept_btn, 'tap', done.bind(null, true)),
        $on(row, 'keydown', (e) => {
          if (e.key !== 'Tab') return
          e.preventDefault()
          const next = e.target === cancel_btn ? accept_btn : cancel_btn
          next.focus()
        })
      ],
      () => {
        $attr(card, 'aria-labelledby', null)
        $attr(card, 'aria-describedby', null)
        $rm(root)
      }
    )
    return [init, unmount]
  },
  confirmOpen = (title, detail, accept, cancel) => {
    let init
    const [result, close] = boxDialog((card, done) => {
      const [update, unmount] = confirmMount(card, done)
      init = update
      init(title, detail, accept, cancel)
      return unmount
    }, 'ConfirmBox')
    return [result, init, close]
  }

export default (...args) => confirmOpen(...args)[0]

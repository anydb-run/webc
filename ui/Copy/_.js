import './_.styl'
import '../Btn/_.js'
import {
  $add,
  $attr,
  $iconBtn,
  $div,
  $label,
  $on,
  $toggle,
  $txt,
  $unRoot
} from '../dom/_.js'
import { $i18n } from '../$i18n/_.js'
import Pop from '../Pop/_.js'

const IDLE = 0,
  DONE = 1,
  FAILED = 2,
  RESET_MS = 2000

// Report only the latest clipboard write, and ignore completions after unmount.
export default (dom, textGet) => {
  const root = $div('Copy'),
    btn = $iconBtn('BtnIco')
  $add(dom, root)

  let timer,
    tip,
    text = [],
    state = IDLE,
    request = 0

  const [setOpen, un_pop] = Pop(
      root,
      (trig) => $add(trig, btn),
      (body) => {
        tip = body
        $attr(tip, 'aria-hidden', 'true')
      }
    ),
    show = (next) => {
      clearTimeout(timer)
      state = next
      const done = next === DONE
      $toggle(root, 'Done', done)
      setOpen(next !== IDLE, done ? 'Done' : '')
      $txt(tip, text[next])
      if (next !== IDLE) timer = setTimeout(reset, RESET_MS)
    },
    reset = () => {
      if (state !== IDLE) show(IDLE)
    },
    onTap = async () => {
      const val = textGet()
      if (!val) return
      const id = ++request
      reset()
      let result = DONE
      try {
        await navigator.clipboard.writeText(val)
      } catch {
        result = FAILED
      }
      if (id === request) show(result)
    },
    un_lang = $i18n((copy, done, failed) => {
      text = [copy, done, failed]
      $label(btn, copy)
      $txt(tip, text[state])
    }),
    un_tap = $on(btn, 'tap', onTap),
    un_enter = $on(btn, 'mouseenter', reset)

  return $unRoot(root, [
    un_lang,
    un_tap,
    un_enter,
    un_pop,
    () => {
      ++request
      clearTimeout(timer)
    }
  ])
}

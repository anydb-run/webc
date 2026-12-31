import './_.styl'
import '../Btn/_.js'
import {
  $add,
  $div,
  $iconBtn,
  $label,
  $new,
  $on,
  $rm,
  $txt,
  $un,
  $unClear
} from '../dom/_.js'

// Keep return destinations, never hidden forms containing credentials.
export default (dom) => {
  const un_li = []
  let previous
  const back = () => previous?.(),
    open = (body, onBack) => {
      $unClear(un_li)
      previous = onBack
      $add(dom, body)
      un_li.push(() => $rm(body))
      const header = () => {
        const head = $div('StepNav'),
          title = $new('h2'),
          btn = $iconBtn('BtnIco StepBack'),
          init = (text, label) => {
            $txt(title, text)
            if (label) $label(btn, label)
          },
          setBack = (fn) => {
            previous = fn
            if (!fn) $rm(btn)
            else if (!btn.parentNode) $add(head, btn)
          }
        $add(head, title)
        $add(body, head)
        setBack(onBack)
        un_li.push($on(btn, 'tap', back))
        return { head, init, setBack }
      }
      return [header, un_li]
    },
    unmount = $un(un_li, () => {
      previous = undefined
    })
  return { open, back, unmount }
}

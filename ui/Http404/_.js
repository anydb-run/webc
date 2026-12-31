import './_.styl'
import '../Btn/_.js'
import {
  $a,
  $add,
  $attr,
  $b,
  $div,
  $motionReduce,
  $new,
  $on,
  $txt,
  $unRoot
} from '../dom/_.js'
import { $i18n } from '../$i18n/_.js'
import motion from './js/motion.js'

const buildEye = (eye_el) => {
  const [wrap, ball, pupil, glare, sparkle] = [
    'wrap',
    'ball',
    'pupil',
    'glare',
    'sparkle'
  ].map((cls) => $b(cls))
  $add(pupil, glare, sparkle)
  $add(ball, pupil)
  $add(wrap, ball)
  $add(eye_el, wrap)
  return pupil
}

// Mount interactive liquid-glass 404 ghost scene and return [setHref, unmount]
export default (dom, home_href = '/', onHome = null) => {
  const root = $div('Http404'),
    message = $div('message'),
    btn = $a('Btn Main'),
    h1 = $new('h1'),
    ghost_area = $div('ghost-area'),
    ghost = $div('ghost'),
    eye_box = $div('eyes'),
    eyes = [$b('eye'), $b('eye')],
    pupils = eyes.map(buildEye),
    shadow = $div('shadow'),
    setHref = (href = '/') => {
      home_href = href
      $attr(btn, 'href', href)
    },
    un_li = [
      $i18n((msg, home) => {
        $txt(h1, msg)
        $txt(btn, home)
      })
    ]

  setHref(home_href)
  $add(eye_box, ...eyes)
  $add(ghost, eye_box)
  $add(ghost_area, ghost, shadow)
  $add(message, btn, h1)
  $add(root, message, ghost_area)
  $add(dom, root)

  if (onHome) {
    un_li.push(
      $on(btn, 'tap', (e) => {
        e.preventDefault()
        onHome(home_href, e)
      })
    )
  }
  if (!$motionReduce()?.matches)
    un_li.push(motion(root, ghost_area, ghost, shadow, eye_box, eyes, pupils))

  return [setHref, $unRoot(root, un_li)]
}

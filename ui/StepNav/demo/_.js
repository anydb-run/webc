import demoBox from '../../_demo/box.js'
import { $add, $btn, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import StepNav from '../_.js'

export default (dom) => {
  const wrap = demoBox(),
    nav = StepNav(wrap),
    show = (index) => {
      const body = $div('DemoCol'),
        [header, un_li] = nav.open(
          body,
          index ? show.bind(null, index - 1) : undefined
        ),
        { init } = header(),
        btn = $btn('Btn Main')
      $add(body, btn)
      un_li.push(
        $on(btn, 'tap', show.bind(null, (index + 1) % 3)),
        $i18n((start, choose, finish, next, restart, back) => {
          init([start, choose, finish][index], back)
          $txt(btn, index === 2 ? restart : next)
        })
      )
    }
  $add(dom, wrap)
  show(0)
  return $unRoot(wrap, [nav.unmount])
}

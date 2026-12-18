import '../../_demo/_.js'
import '../../Btn/_.js'
import { $add, $btn, $on, $span, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Countdown from '../_.js'

export default (dom) => {
  const btn = $btn('Btn LgBtn'),
    label = $span(),
    [init, drop] = Countdown(btn),
    restart = () => init(30)
  $add(btn, label)
  $add(dom, btn)
  restart()
  return $unRoot(btn, [
    drop,
    $on(btn, 'tap', restart),
    $i18n((restart_timer) => $txt(label, restart_timer))
  ])
}

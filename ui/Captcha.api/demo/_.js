import '../../_demo/_.js'
import '../../Captcha/demo/_.styl'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import captcha from '../_.js'

export default (dom) => {
  const wrap = $div('DemoCol CaptchaDemo'),
    info = $div('DemoMsg'),
    un = [$i18n((local) => $txt(info, local))]
  $add(wrap, info)
  $add(dom, wrap)
  // Published docs must never request a visitor's loopback server.
  if (location.origin === 'http://127.0.0.1:3000') {
    const [mount] = captcha('http://127.0.0.1:18763/captcha')
    un.push(mount(wrap))
  }
  return $unRoot(wrap, un)
}

import { $add, $div, $iconBtn, $on, $span, $txt } from '../../dom/_.js'
import {
  CH_TEXT,
  P_CLS,
  P_ID,
  SIGNUP,
  TXT_RESET,
  TXT_SIGNUP
} from '../../user/_.js'
import { T_RESET_WAY, T_SIGNUP_WAY } from '../text.js'

export default (page, back, ch_li, selected_id, choose, mode) => {
  const title_idx = mode === SIGNUP ? T_SIGNUP_WAY : T_RESET_WAY,
    label_idx = mode === SIGNUP ? TXT_SIGNUP : TXT_RESET,
    [body, , , un_li] = page(title_idx, null, null, back)
  const list = $div('AuthMethods')
  $add(body, list)
  for (let i = 0; i < ch_li.length; ++i) {
    const ch = ch_li[i],
      btn = $iconBtn('Btn AuthMethod ' + ch[P_CLS]),
      label = $span()
    un_li.push(
      ch[CH_TEXT]((ch_t) => $txt(label, ch_t[label_idx])),
      $on(btn, 'tap', () => choose(ch))
    )
    $add(btn, label, $span('AuthEnter'))
    $add(list, btn)
    if (ch[P_ID] === selected_id) btn.focus({ preventScroll: true })
  }
}

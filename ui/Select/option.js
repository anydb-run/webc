import { $add, $attr, $btn, $find, $get, $one, $span, $txt } from '../dom/_.js'

const C_OPT = 'Opt',
  C_TEXT = 'OptTxt',
  C_META = 'OptMeta'

// Keep the option markup and the corresponding hydration tuple together.
export const optionNew = ([value, label, meta = '']) => {
    const opt = $btn(C_OPT + ' LgOption'),
      text = $span(C_TEXT + ' LgEllipsis')
    $attr(opt, 'role', 'option')
    $attr(opt, 'data-val', value)
    $txt(text, label)
    $add(opt, text)
    if (meta !== '') {
      const hint = $span(C_META)
      $txt(hint, meta)
      $add(opt, hint)
    }
    return opt
  },
  optionRead = (host) =>
    $find(host, C_OPT).map((opt) => [
      $get(opt, 'data-val'),
      $one(opt, C_TEXT).textContent,
      $one(opt, C_META)?.textContent
    ])

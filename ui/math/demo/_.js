import './_.styl'
import '../../_demo/_.js'
import '../../Btn/_.js'
import '../../Input/_.js'
import { $i18n } from '../../$i18n/_.js'
import Copy from '../../Copy/_.js'
import TabLine from '../../TabLine/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $new,
  $on,
  $span,
  $toggle,
  $txt,
  $unRoot
} from '../../dom/_.js'
import mathml from '../_.js'
import { ERR_UNKNOWN_CMD } from '../const/err.js'

const TEX_LI = [
  String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
  String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`,
  String.raw`A = \begin{pmatrix}
  a & b \\
  c & d
\end{pmatrix}`,
  String.raw`|x| = \begin{cases}
  x & x \ge 0 \\
  -x & x < 0
\end{cases}`
]

// The first language change on a server-rendered page remounts the demo.
let saved_idx = 0,
  saved_li = TEX_LI

export default (dom) => {
  const wrap = $div('MathDemo DemoCol'),
    preview = $div('MathPreview'),
    note = $div('DemoMsg'),
    formula = $div('MathFormula'),
    row = $div('DemoRow'),
    title = $span(),
    reset = $btn('Btn Sm'),
    input = $new('textarea', 'Input Mono'),
    draft_li = [...saved_li]
  let current = saved_idx,
    empty_text = '',
    invalid_text = '',
    unknownText = () => ''

  const render = () => {
      const tex = input.value.trim()
      let html = '',
        message = ''
      if (tex) {
        try {
          html = mathml(tex, true)
        } catch (err) {
          message =
            err[0] === ERR_UNKNOWN_CMD ? unknownText(err[1]) : invalid_text
        }
      }
      formula.innerHTML = html
      $txt(note, tex ? message : empty_text)
      $toggle(note, 'InputError', Boolean(message))
      $attr(input, 'aria-invalid', message ? 'true' : null)
      reset.disabled = input.value === TEX_LI[current]
    },
    select = (idx) => {
      current = idx
      input.value = draft_li[idx]
      render()
    },
    [init, , un_tab] = TabLine(
      wrap,
      TEX_LI.map((_, i) => i),
      current,
      select
    )

  $attr(formula, 'dir', 'ltr')
  $attr(note, 'role', 'status')
  $attr(input, 'dir', 'ltr')
  $attr(input, 'autocapitalize', 'off')
  $attr(input, 'autocorrect', 'off')
  input.spellcheck = false
  input.rows = 4
  $add(preview, formula, note)
  $add(row, title, reset)
  $add(wrap, preview, row, input)
  $add(dom, wrap)
  select(current)

  return $unRoot(wrap, [
    () => {
      saved_idx = current
      saved_li = draft_li
    },
    un_tab,
    Copy(row, () => input.value),
    $on(input, 'input', () => {
      draft_li[current] = input.value
      render()
    }),
    $on(reset, 'tap', () => {
      draft_li[current] = TEX_LI[current]
      select(current)
    }),
    $i18n(
      (
        examples,
        quadratic,
        integral,
        matrix,
        cases,
        source,
        restore,
        empty,
        invalid,
        unknown
      ) => {
        init(examples, [quadratic, integral, matrix, cases])
        $txt(title, source)
        $attr(input, 'aria-label', source)
        $txt(reset, restore)
        empty_text = empty
        invalid_text = invalid
        unknownText = unknown
        render()
      }
    )
  ])
}

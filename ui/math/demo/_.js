import './_.styl'
import { $i18n } from '../../$i18n/_.js'
import editor from '../../_demo/editor.js'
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

export default editor({
  name: 'Math',
  rows: 4,
  sample_li: TEX_LI,
  render: (tex) => mathml(tex, true),
  localize: (update) =>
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
      ) =>
        update(
          examples,
          [quadratic, integral, matrix, cases],
          source,
          restore,
          empty,
          invalid,
          (err) => err[0] === ERR_UNKNOWN_CMD && unknown(err[1])
        )
    )
})

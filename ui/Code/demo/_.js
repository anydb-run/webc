import './_.styl'
import '../../Btn/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $btn, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import Code from '../_.js'

const BLOCK_LI = [
  "const [setText, unmount] = Code(host, 'hello world', 'js')",
  "setText('updated snippet')"
]

// Standalone demo for inline command row, block update and clipboard copy
export default (dom) => {
  const wrap = $div('CodeDemo'),
    update_btn = $btn('Btn Sm'),
    [, un_inline] = Code(wrap, 'bun x @webc.site/cli add Code', 'sh', true),
    [set_block, un_block] = Code(wrap, BLOCK_LI[0], 'js')

  let next = 0
  $add(wrap, update_btn)

  $add(dom, wrap)

  return $unRoot(wrap, [
    un_inline,
    un_block,
    $on(update_btn, 'tap', () => {
      next = (next + 1) % BLOCK_LI.length
      set_block(BLOCK_LI[next])
    }),
    $i18n((update) => $txt(update_btn, update))
  ])
}

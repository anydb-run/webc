import './_.styl'
import { $add, $div } from '@webc.site/web'
import Code from '../_.js'

// Standalone demo for Code inline command row and multiline block
export default (dom) => {
  const wrap = $div('CodeDemo'),
    [, un_inline] = Code(wrap, 'bun x @webc.site/cli add Code', 'sh', true),
    [, un_block] = Code(
      wrap,
      "const [setText, unmount] = Code(host, 'hello world', 'js')\nsetText('updated snippet')",
      'js'
    )

  $add(dom, wrap)

  return () => {
    un_inline()
    un_block()
  }
}

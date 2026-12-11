import './_.styl'
import { $add, $div } from '../../dom/_.js'
import Code from '../_.js'

// Standalone demo for Code inline command row and multiline block
export default (dom) => {
  const wrap = $div('CodeDemo'),
    [, un_inline] = Code(wrap, 'bun x @webc.site/cli add Code', {
      lang: 'sh',
      inline: true
    }),
    [, un_block] = Code(
      wrap,
      "const [setText, unmount] = Code(host, 'hello world', 'js')\nsetText('updated snippet')",
      { lang: 'js' }
    )

  $add(dom, wrap)

  return () => {
    un_inline()
    un_block()
  }
}

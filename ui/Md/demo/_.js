import './_.styl'
import { $add, $div } from '@webc.site/web'
import Md from '../_.js'

const SAMPLE_MD =
  '# Markdown Renderer\n\n' +
  'Seamless typography directly on the canvas with `inline` code and [links](https://webc.site).\n\n' +
  '## Features\n\n' +
  '- Safe link protocol filtering\n' +
  '- Embedded light code blocks with one-click copy\n\n' +
  '> Minimal, readable, and dependency-light.\n\n' +
  '```js\nconst [setMd, unmount] = Md(host, text)\n```\n'

// Standalone demo for seamless Md Markdown renderer
export default (dom) => {
  const wrap = $div('MdDemo')
  $add(dom, wrap)
  const [, unmount] = Md(wrap, SAMPLE_MD)
  return unmount
}

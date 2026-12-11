import './_.styl'
import { $add, $div, $rm, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Md from '../_.js'

// Standalone demo for seamless Md Markdown renderer
export default (dom) => {
  const wrap = $div('MdDemo')
  $add(dom, wrap)
  const [setMd, un_md] = Md(wrap, ''),
    un_i18n = $i18n((h1, intro, h2, f1, f2, quote) =>
      setMd(
        '# ' +
          h1 +
          '\n\n' +
          intro +
          '\n\n## ' +
          h2 +
          '\n\n- ' +
          f1 +
          '\n- ' +
          f2 +
          '\n\n> ' +
          quote +
          '\n\n```js\nconst [setMd, unmount] = Md(host, text)\n```\n'
      )
    )

  return $un([un_i18n, un_md], () => $rm(dom, wrap))
}

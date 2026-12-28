import { demoMarkdown } from '../../_demo/_.js'
import '../../Btn/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $btn, $on, $txt, $unRoot } from '../../dom/_.js'
import { boxScope } from '../../Box/_.js'
import { mdDialog } from '../_.js'

export default (dom) => {
  const btn = $btn('Btn Main LgBtn'),
    [open, close] = boxScope(mdDialog)
  let url
  $add(dom, btn)
  return $unRoot(btn, [
    $i18n((preview, heading, content) => {
      $txt(btn, preview)
      url = demoMarkdown(heading, content)
    }),
    close,
    $on(btn, 'tap', () => open(url))
  ])
}

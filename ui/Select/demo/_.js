import './_.styl'
import { $add, $div, $txt } from '@webc.site/web'
import Select from '../_.js'

// Standalone demo for native-backed Select dropdown
export default (dom) => {
  const wrap = $div('SelectDemo'),
    msg = $div('Msg'),
    [, , unmount] = Select(wrap, ['bun', 'npx', 'deno'], 'bun', (val) =>
      $txt(msg, 'Selected: ' + val)
    )

  $txt(msg, 'Selected: bun')
  $add(wrap, msg)
  $add(dom, wrap)

  return unmount
}

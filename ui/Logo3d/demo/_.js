import '../../_demo/_.js'
import './_.styl'
import { $i18n } from '../../$i18n/_.js'
import { $add, $div, $new, $txt, $unRoot } from '../../dom/_.js'
import Logo3d from '../_.js'

// Standalone demo for Logo3d
export default (dom) => {
  const wrap = $div('Logo3dDemo'),
    host = $div('Stage3d Logo3d'),
    note = $div('DemoMsg')
  $add(host, $new('canvas'))
  $add(wrap, host, note)
  $add(dom, wrap)
  return $unRoot(wrap, [
    Logo3d(host),
    $i18n((hint) => {
      $txt(note, hint)
    })
  ])
}

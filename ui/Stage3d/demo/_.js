import '../../_demo/_.js'
import './_.styl'
import { $i18n } from '../../$i18n/_.js'
import { $add, $div, $new, $txt, $unRoot } from '../../dom/_.js'
import Logo3d from '../../Logo3d/_.js'
import logo_url from '../../Logo3d/res/logo.svg'

// Compare the static fallback image with a live instance of the same asset.
export default (dom) => {
  const root = $div('Stage3dDemo'),
    cls = 'Stage3d Logo3d',
    left_col = $div('Stage3dCol'),
    right_col = $div('Stage3dCol'),
    still = $div(cls),
    live = $div(cls),
    left_msg = $div('DemoMsg'),
    right_msg = $div('DemoMsg')
  const img = $new('img')
  img.className = 'StageFallback'
  img.alt = ''
  img.src = logo_url
  $add(still, img)
  $add(live, $new('canvas'))
  $add(left_col, still, left_msg)
  $add(right_col, live, right_msg)
  $add(root, left_col, right_col)
  $add(dom, root)
  return $unRoot(root, [
    Logo3d(live),
    $i18n((static_img, live_canvas) => {
      $txt(left_msg, static_img)
      $txt(right_msg, live_canvas)
    })
  ])
}

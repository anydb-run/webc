import './_.styl'
import { $i18n } from '../../$i18n/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import Switch from '../../Switch/_.js'
import demoBox from '../../_demo/box.js'
import settings from '../../_demo/settings.js'
import profileNew from '../../_demo/profile.js'

export default (dom) => {
  const wrap = $div('UserConfDemo DemoFrame DemoCol'),
    card = demoBox(),
    hint = $div('DemoMsg'),
    { add, operations, clear } = profileNew(),
    [load, rename, upload, ...rest] = operations,
    [input, label, drop] = Switch(wrap, true, () => {
      close()
      close = mount(card, 1)
    }),
    // Hide only the avatar in the snapshot. The saved image stays available.
    mount = settings([
      (uid) => {
        const profile = load(uid)
        if (!input.checked) profile[3] = ''
        return profile
      },
      rename,
      (uid, file) => {
        const url = upload(uid, file)
        input.checked = true
        return url
      },
      ...rest
    ])
  add(1, 'Mira', 'mira@example.com', 'demo', 'Sunset')
  $add(wrap, card, hint)
  $add(dom, wrap)
  let close = mount(card, 1)
  return $unRoot(wrap, [
    clear,
    drop,
    () => close(),
    $i18n((has_avatar, hint_text) => {
      label(has_avatar)
      $txt(hint, hint_text)
    })
  ])
}

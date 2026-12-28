import './_.styl'
import '../_.js'
import { $a, $add, $div, $new, $txt, $unRoot } from '../../dom/_.js'
import { $i18n, LANG } from '../../$i18n/_.js'
import Logo3d from '../../Logo3d/_.js'

const BTN = 'Btn LgBtn Multiline'

export default (dom) => {
  // The standalone preview mounts on body without the site router.
  const base = dom === document.body ? 'https://webc.site' : '',
    root = $div('Hero HeroDemo'),
    row = $div('HeroRow'),
    mark = $div('HeroMark Stage3d Logo3d'),
    copy = $div('H1 Start'),
    title = $new('h1'),
    sub = $div('Brief'),
    actions = $div('BtnActions'),
    primary = $a(BTN + ' Main'),
    secondary = $a(BTN),
    un_i18n = $i18n((brief, all, docs) => {
      $txt(sub, brief)
      $txt(primary, all)
      $txt(secondary, docs)
      const prefix = base + '/' + LANG
      primary.href = prefix + '/ui'
      secondary.href = prefix + '/doc/dev'
    })
  $txt(title, 'WebC')
  $add(mark, $new('canvas'))
  $add(actions, primary, secondary)
  $add(copy, title, sub, actions)
  $add(row, mark, copy)
  $add(root, row)
  $add(dom, root)
  return $unRoot(root, [un_i18n, Logo3d(mark)])
}

import './_.styl'
import '../_.js'
import { $a, $add, $div, $new, $txt, $unRoot } from '../../dom/_.js'
import Logo3d from '../../Logo3d/_.js'

const BTN = 'Btn LgBtn Multiline'

export default (dom) => {
  const root = $div('Hero HeroDemo'),
    row = $div('HeroRow'),
    mark = $div('HeroMark Stage3d Logo3d'),
    copy = $div('H1 Start'),
    title = $new('h1'),
    sub = $div('Brief'),
    actions = $div('BtnActions'),
    primary = $a(BTN + ' Main'),
    secondary = $a(BTN)
  $txt(title, 'WebC')
  $txt(sub, 'HTML + CSS + JS')
  $txt(primary, 'GitHub')
  $txt(secondary, 'AtomGit')
  primary.href = 'https://github.com/anydb-run/webc'
  secondary.href = 'https://atomgit.com/anydb/webc'
  $add(mark, $new('canvas'))
  $add(actions, primary, secondary)
  $add(copy, title, sub, actions)
  $add(row, mark, copy)
  $add(root, row)
  $add(dom, root)
  return $unRoot(root, [Logo3d(mark)])
}

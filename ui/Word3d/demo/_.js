import '../../_demo/_.js'
import './_.styl'
import { $i18n } from '../../$i18n/_.js'
import { $add, $div, $new, $span, $txt, $unRoot } from '../../dom/_.js'
import Logo3d from '../../Logo3d/_.js'
import track from '../../Logo3d/js/word.js'
import word_svg from '../../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../Logo3d/js/const.js'
import Word3d from '../_.js'

// Demonstrate Logo3d driving Word3d and an optional Brief caption together.
export default (dom) => {
  const root = $div('Word3dDemo'),
    row = $div('Word3dRow'),
    mark = $div('Stage3d Logo3d'),
    word = $div('Stage3d Word3d'),
    caption = $div('Brief'),
    note = $div('DemoMsg')
  $add(mark, $new('canvas'))
  $add(word, $new('canvas'), $span())
  $txt(word.lastChild, 'WebC')
  word.lastChild.hidden = true
  $add(row, mark, word, caption)
  $add(root, row, note)
  $add(dom, root)
  return $unRoot(root, [
    Logo3d(mark, Word3d(track, word_svg, WORD_THEME)),
    $i18n((brief, hint) => {
      $txt(caption, brief)
      $txt(note, hint)
    })
  ])
}

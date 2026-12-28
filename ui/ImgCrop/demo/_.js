import './_.styl'
import demoBox from '../../_demo/box.js'
import avatar, { imageSource } from '../../_demo/avatar.js'
import { $add, $attr, $btn, $div, $span, $txt, $unRoot } from '../../dom/_.js'
import { onOption } from '../../dom/choice.js'
import ImgCrop from '../_.js'

const SAMPLE_LI = [
  ['Sunset', '1:1'],
  ['Peaks', '16:9'],
  ['Balloon', '3:4'],
  ['Valley', '3:1'],
  ['Beacon', '9:16']
]

export default (dom) => {
  const root = $div('ImgCropDemo DemoFrame DemoCol'),
    samples = $div('CropSamples'),
    card = demoBox(),
    un_li = [],
    buttons = SAMPLE_LI.map(([name, ratio]) => {
      const button = $btn('CropSample'),
        text = $span()
      un_li.push(avatar(button, name))
      $attr(text, 'dir', 'ltr')
      $txt(text, ratio)
      $add(button, text)
      $add(samples, button)
      return button
    }),
    select = (index) => {
      buttons.forEach((button, i) =>
        $attr(button, 'aria-pressed', String(i === index))
      )
    },
    show = (index) => {
      drop?.()
      const src = imageSource(SAMPLE_LI[index][0], buttons[index])
      // A local upload replaces the sample without selecting a different ratio.
      drop = ImgCrop(card, src, (ready) => {
        if (!ready) select(-1)
      }).unmount
      select(index)
    }
  let drop
  $add(root, samples, card)
  $add(dom, root)
  un_li.push(onOption(samples, show), () => drop())
  show(0)
  return $unRoot(root, un_li)
}

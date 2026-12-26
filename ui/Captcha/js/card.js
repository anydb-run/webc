import { $add, $attr, $b, $btn, $div, $img, $span } from '../../dom/_.js'

// The card owns the hint URL, including loads aborted during image decoding.
export default (dom) => {
  const root = $div(),
    head = $div('CapHead'),
    ico = $b('CapTipIco'),
    img = $img('CapTipImg'),
    mid = $div('CapMid'),
    title = $div('CapTitle'),
    sub = $div('CapSub'),
    ref = $btn('CapRef'),
    stage = $div('CapStage'),
    mask = $div('CapMask'),
    resume = $btn('CapResume'),
    message = $span('CapMessage'),
    action = $span('CapAction')
  $attr(title, 'role', 'status')
  $attr(message, 'role', 'status')
  $attr(img, 'alt', '')
  $attr(img, 'draggable', 'false')
  $add(ico, img)
  $add(mid, title, sub)
  $add(head, ico, mid, ref)
  $add(resume, message, action)
  $add(stage, mask)
  $add(root, head, stage, resume)
  $add(dom, root)
  let url
  const hintLoad = (blob) => {
      url = URL.createObjectURL(blob)
      $attr(img, 'src', url)
      return img.decode()
    },
    hintDrop = () => {
      if (!url) return
      $attr(img, 'src', null)
      URL.revokeObjectURL(url)
      url = undefined
    }
  return {
    root,
    title,
    sub,
    ref,
    stage,
    mask,
    resume,
    message,
    action,
    hintLoad,
    hintDrop
  }
}

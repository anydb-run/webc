import './_.styl'
import '../Btn/_.js'
import '../Load/_.js'
import { $i18n } from '../$i18n/_.js'
import {
  $add,
  $attr,
  $div,
  $iconBtn,
  $new,
  $reveal,
  $rm,
  $span,
  $style,
  $txt,
  $unClear,
  $unRoot
} from '../dom/_.js'
import { errorBox } from '../Input/_.js'
import { popButton } from '../Pop/_.js'
import Scroll, { scrollView } from '../Scroll/_.js'
import geometry, { MIN_SIZE } from './geometry.js'
import loadImage from './image.js'
import gesture from './gesture.js'
import picker from './picker.js'

const SIDE = 512,
  percent = (value, total) => (100 * value) / total + '%'

export default (dom, url, onReady, min_size = MIN_SIZE, initial_frame) => {
  if (!Number.isInteger(min_size) || min_size < 1)
    throw new RangeError('min_size')
  const root = $div('ImgCrop'),
    stage = $div('CropStage'),
    frame = $div('CropFrame'),
    handle_map = new Map(),
    canvas = $new('canvas', 'CropPreview'),
    tools = $div('CropTools'),
    replace = $iconBtn('BtnIco CropReplace'),
    error = errorBox('CropError'),
    source_un_li = [],
    feedback = () => $txt(error, failure?.()),
    failed = () => {
      failure = () => load_error
      feedback()
    },
    ready = (image) => {
      const { naturalWidth: width, naturalHeight: height } = image,
        crop = geometry(width, height, min_size)
      if (!crop) {
        failure = () => size_error
        feedback()
        return
      }
      if (Array.isArray(initial_frame) && initial_frame.length === 3) {
        const [ix, iy, isize] = initial_frame,
          [, , cur_size] = crop.frame()
        if (isize > 0) crop.scale(isize / cur_size)
        crop.place(ix, iy)
      }
      active_crop = crop
      active_dim = [width, height]
      const ctx = canvas.getContext('2d'),
        draw = () => {
          const [x, y, size] = crop.frame(),
            ratio = SIDE / size
          $style(frame, {
            left: percent(x, width),
            top: percent(y, height),
            width: percent(size, width),
            height: percent(size, height)
          })
          ctx.clearRect(0, 0, SIDE, SIDE)
          ctx.drawImage(
            image,
            -x * ratio,
            -y * ratio,
            width * ratio,
            height * ratio
          )
        }
      ctx.imageSmoothingQuality = 'high'
      $add(stage, image, frame)
      source_un_li.push(
        () => $rm(frame),
        gesture(stage, handle_map, image, crop, draw, reveal)
      )
      draw()
      reveal('center')
      sync()
      onReady?.(true)
    },
    load = (src) => {
      const height = scrollView(inner).clientHeight
      $unClear(source_un_li)
      onReady?.(false)
      canvas.width = SIDE
      failure = undefined
      feedback()
      source_un_li.push(loadImage(stage, src, height, ready, failed))
    },
    [inner, sync, un_scroll] = Scroll(root, 'v', 'CropScroll'),
    reveal = (block) => $reveal(scrollView(inner), frame, block),
    [choose, un_picker] = picker(root, (file) => {
      source_file = file
      const src = URL.createObjectURL(file)
      load(src)
      source_un_li.push(() => URL.revokeObjectURL(src))
    }),
    cropMeta = () => {
      if (!active_crop) return null
      const [x, y, size] = active_crop.frame(),
        [width, height] = active_dim
      return [
        source_file,
        Math.round(x),
        Math.round(y),
        Math.round(size),
        width,
        height
      ]
    },
    file = async () => {
      if (!frame.parentNode) return null
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, 'image/png')
      )
      return blob && new File([blob], 'avatar.png', { type: blob.type })
    }
  let failure,
    load_error,
    size_error,
    active_crop,
    active_dim,
    source_file = null
  canvas.height = SIDE
  stage.tabIndex = 0
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const handle = $span(
        'CropHandle ' + (sy < 0 ? 'N' : 'S') + (sx < 0 ? 'W' : 'E')
      )
      handle_map.set(handle, [sx, sy])
      $add(frame, handle)
    }
  }
  $add(tools, canvas, error)
  $add(inner, stage)
  $add(root, tools)
  $add(dom, root)
  const [label, un_pop] = popButton(tools, replace, choose, 'start'),
    unmount = $unRoot(root, [
      un_picker,
      un_scroll,
      () => $unClear(source_un_li),
      un_pop,
      $i18n((crop_keys, crop_preview, upload_image, load_failed, too_small) => {
        $attr(stage, 'aria-label', crop_keys)
        $attr(canvas, 'aria-label', crop_preview)
        label(upload_image)
        load_error = load_failed
        size_error = too_small(min_size)
        feedback()
      })
    ])
  load(url)
  return { stage, canvas, file, crop: cropMeta, unmount }
}

import { $busy, $img, $loadBox, $rm } from '../dom/_.js'

// A superseded decode may finish after the next image has started loading.
export default (stage, src, height, ready, failed) => {
  const image = $img(),
    wait = $loadBox(stage, stage),
    done = () => {
      $rm(wait)
      $busy(stage, false)
      stage.style.height = ''
    },
    decode = async () => {
      try {
        await image.decode()
      } catch {
        if (!wait.parentNode) return
        done()
        failed()
        return
      }
      if (!wait.parentNode) return
      done()
      ready(image)
    }
  if (height) stage.style.height = height + 'px'
  image.alt = ''
  image.draggable = false
  image.crossOrigin = 'anonymous'
  image.referrerPolicy = 'no-referrer'
  image.src = src
  void decode()
  return () => {
    if (wait.parentNode) done()
    $rm(image)
    image.removeAttribute('src')
  }
}

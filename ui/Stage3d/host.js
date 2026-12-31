import { $img, $motionReduce, $on, $un } from '../dom/_.js'
import { onLeave } from '../dom/detach.js'

// A deferred scene and a directly mounted stage share the same fallback policy.
export default (host, url, start) => {
  let image
  const fallback = (show) => {
      if (!url || show === Boolean(image)) return
      if (!show) {
        image.remove()
        image = undefined
        return
      }
      image = $img('StageFallback')
      image.alt = ''
      image.setAttribute('aria-hidden', 'true')
      image.src = url
      host.append(image)
    },
    clear = () => fallback(false)
  if (!navigator.gpu) {
    fallback(true)
    return clear
  }
  const reduced = $motionReduce()
  if (!reduced?.matches) return $un([start(fallback)], clear)

  fallback(true)
  const resume = () => {
      off()
      leave()
      clear()
      un_li.push(start(fallback))
    },
    off = $on(reduced, 'change', resume),
    un_li = [off],
    un = $un(un_li, clear),
    leave = onLeave(host, un)
  un_li.push(leave)
  return un
}

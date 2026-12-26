import { $on, $un } from './_.js'

// Observe all elements for the lifetime of one layout.
const resizeBind = (resize, ...el_li) => {
  const observer = new document.defaultView.ResizeObserver(resize)
  for (const el of el_li) observer.observe(el)
  return () => observer.disconnect()
}

export default resizeBind

// Re-run on element resize and font loading/ready events with idempotent teardown.
export const watchLayout = (onChange, ...el_li) => {
  let active = true
  const un_li = [],
    fire = () => {
      if (active) onChange()
    }
  if (document.defaultView?.ResizeObserver)
    un_li.push(resizeBind(fire, ...el_li))
  const { fonts } = document
  if (fonts?.addEventListener && fonts?.removeEventListener)
    un_li.push($on(fonts, 'loadingdone', fire))
  if (fonts?.ready) {
    const waitFonts = async () => {
      await fonts.ready
      fire()
    }
    void waitFonts()
  }
  return $un(un_li, () => {
    active = false
  })
}

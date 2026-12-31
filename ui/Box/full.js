import './full.styl'
import Box from './_.js'
import { $on, $un } from '../dom/_.js'

// The keyboard can shrink the visual viewport without changing layout height.
export default (render, dom, onClose) =>
  Box(
    (card, close) => {
      const drop = render(card, close),
        viewport = globalThis.visualViewport
      if (!viewport) return drop
      const resize = () => {
        card.style.setProperty('--box-viewport-height', viewport.height + 'px')
      }
      resize()
      return $un([$on(viewport, 'resize', resize)], drop)
    },
    dom,
    'Wide FullBox',
    onClose
  )

import { $div } from '../../dom/_.js'
import { HEIGHT, WIDTH } from './rules.js'

// Both the loading placeholder and the live scene reserve the same rectangle.
export const sceneFrame = (cls) => {
    const el = $div(cls)
    el.style.setProperty('--flight-aspect', WIDTH + ' / ' + HEIGHT)
    return el
  },
  locate = (el, x, y) => {
    el.style.left = (x * 100) / WIDTH + '%'
    el.style.top = (y * 100) / HEIGHT + '%'
  }

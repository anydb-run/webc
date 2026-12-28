// DOM strings stop at the pointer boundary. These are the two wire bits.
import { OTHER, MOUSE, TOUCH, PEN } from './rules.js'

export default (type) => {
  if (type === 'mouse') return MOUSE
  if (type === 'touch') return TOUCH
  if (type === 'pen') return PEN
  return OTHER
}

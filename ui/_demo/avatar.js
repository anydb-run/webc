import './avatar.styl'
import { avatarClass } from '../Avatar/_.js'
import { $one } from '../dom/_.js'

// Read the same locally bundled artwork the demo shows in the account row.
export const imageSource = (url, dom) =>
  url.startsWith('blob:')
    ? url
    : getComputedStyle($one(dom, 'Avatar')).backgroundImage.slice(5, -2)

export default avatarClass

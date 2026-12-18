import { boxOpen } from '../Box/_.js'
import { C_MODAL } from './js/uiConst.js'

// The challenge belongs to this request, including retries.
export default (mount) => (signal, challenge, dom) =>
  boxOpen((card, done) => mount(card, done, challenge), C_MODAL, signal, dom)

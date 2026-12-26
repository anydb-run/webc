import { boxOpen } from '../Box/_.js'

// The challenge belongs to this request, including retries.
export default (mount) => (signal, challenge, dom) =>
  boxOpen((card, done) => mount(card, done, challenge), 'CapBox', signal, dom)

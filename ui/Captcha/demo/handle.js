import create from '@i18n.site/captcha'
import verify from '@i18n.site/captcha/verify.js'

let ticket, started
export default ({ data }) => {
  try {
    if (data !== undefined) {
      const current = ticket
      ticket = undefined
      self.postMessage(
        current !== undefined &&
          verify(current, data, performance.now() - started)
      )
      return
    }
    const [packet, next] = create()
    ticket = next
    started = performance.now()
    self.postMessage(packet.buffer, [packet.buffer])
  } catch (err) {
    self.reportError(err)
  }
}

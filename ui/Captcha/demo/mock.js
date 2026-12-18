import { PASS, RETRY, init } from '../_.js'
import requestNew from './request.js'

export default () => {
  const [request, close] = requestNew(),
    submit = async (seed, click_li, signal) => {
      const next = await request(signal, [seed, click_li])
      return next ? [RETRY, next] : [PASS]
    }
  return [...init(request, submit), close]
}

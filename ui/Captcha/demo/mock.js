import { answerWrite } from '../js/answer.js'
import { PASS, RETRY, init } from '../_.js'
import requestNew from './request.js'

export default () => {
  const [request, close] = requestNew(),
    submit = async (id, commands, trace, signal) => {
      const passed = await request(signal, answerWrite(id, commands, trace))
      return passed ? [PASS] : [RETRY]
    }
  return [...init(request, submit), close]
}

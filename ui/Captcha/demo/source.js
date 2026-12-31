import answerWrite from '../js/answer.js'
import { PASS, RETRY } from '../js/contract.js'
import requestNew from './request.js'

export default () => {
  const [request, close] = requestNew(),
    submit = async (id, commands, trace, signal) => {
      const passed = await request(signal, answerWrite(id, commands, trace))
      return passed ? [PASS] : [RETRY]
    }
  return [request, submit, close]
}

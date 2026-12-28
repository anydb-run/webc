import { answerWrite } from '../js/answer.js'
import { PASS, RETRY } from '../js/contract.js'
import api from '../js/api.js'
import requestNew from './request.js'

export default () => {
  if (process.env.NODE_ENV === 'production') return [...api(), () => {}]
  const [request, close] = requestNew(),
    submit = async (id, commands, trace, signal) => {
      const passed = await request(signal, answerWrite(id, commands, trace))
      return passed ? [PASS] : [RETRY]
    }
  return [request, submit, close]
}

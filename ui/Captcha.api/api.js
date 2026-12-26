import { PASS, RETRY } from '../Captcha/js/contract.js'
import { answerWrite } from '../Captcha/js/answer.js'
import { TYPE, challengeRead } from './wire.js'

export default (url = '/captcha') => {
  const load = async (signal) => {
      const res = await fetch(url, { method: 'POST', signal })
      if (res.status !== 200 || res.headers.get('content-type') !== TYPE)
        throw res
      return challengeRead(await res.arrayBuffer())
    },
    submit = async (id, commands, trace, signal) => {
      const res = await fetch(url + '/verify', {
        method: 'POST',
        headers: { 'Content-Type': TYPE },
        body: answerWrite(id, commands, trace),
        signal
      })
      if (res.status === 204) return [PASS]
      if (res.status === 422) return [RETRY]
      throw res
    }
  return [load, submit]
}

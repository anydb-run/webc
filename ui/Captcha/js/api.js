import { PASS, RETRY, TYPE, challengeRead } from './contract.js'
import { answerWrite } from './answer.js'

export default (url = '/captcha', credentials = 'same-origin') => {
  const load = async (signal) => {
      const res = await fetch(url, { method: 'POST', credentials, signal })
      if (res.status !== 200 || res.headers.get('content-type') !== TYPE)
        throw res
      return challengeRead(await res.arrayBuffer())
    },
    submit = async (id, commands, trace, signal) => {
      const res = await fetch(url + '/verify', {
        method: 'POST',
        credentials,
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

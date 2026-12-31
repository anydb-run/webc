import { netFetch, netRead } from '../net/_.js'
import { PASS, RETRY, TYPE, challengeRead } from '../Captcha/js/contract.js'
import answerWrite from '../Captcha/js/answer.js'

const rejected = (status) => status === 422

export default (url = '/captcha', credentials = 'same-origin') => {
  const load = async (signal) => {
      const res = await netFetch(url, { method: 'POST', credentials, signal })
      if (res.status !== 200 || res.headers.get('content-type') !== TYPE)
        throw res
      return challengeRead(await netRead(res, res.arrayBuffer(), signal))
    },
    submit = async (id, commands, trace, signal) => {
      const res = await netFetch(
        url + '/verify',
        {
          method: 'POST',
          credentials,
          headers: { 'Content-Type': TYPE },
          body: answerWrite(id, commands, trace),
          signal
        },
        rejected
      )
      if (res.status === 204) return [PASS]
      if (rejected(res.status)) return [RETRY]
      throw res
    }
  return [load, submit]
}

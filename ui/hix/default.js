import { init, setFetch } from './_.js'

export default (url, send) => {
  const offUrl = init(url),
    offFetch = setFetch(send)
  return () => {
    offFetch()
    offUrl()
  }
}

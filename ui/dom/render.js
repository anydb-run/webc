import { $unPush } from './_.js'

// A child may request dismissal before it returns its own cleanup.
export default (un_li, render, host, close) => {
  let mounting = true,
    pending
  const dismiss = (...args) => {
    if (mounting) pending = args
    else close(...args)
  }
  try {
    $unPush(un_li, render(host, dismiss))
  } catch (err) {
    // The caller never receives a cleanup handle if mounting fails.
    close(true)
    throw err
  }
  mounting = false
  if (pending) close(...pending)
}

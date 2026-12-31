import './_.styl'
import { loadCached } from '../preload/_.js'
import { ACCOUNT, PLUG_ACCOUNT } from '../user/_.js'

export default (renderAvatar) => [
  ACCOUNT,
  PLUG_ACCOUNT,
  '',
  loadCached(async () =>
    (await import('./view.js')).default.bind(null, renderAvatar)
  )
]

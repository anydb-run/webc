import './_.styl'
import { loadDefault } from '../preload/_.js'
import { hook } from '../rx/_.js'
import { $add, $div, $rm, $un } from '../dom/_.js'
import { lazyDialog, lazyView } from '../lazyMount/_.js'
import authBox from './Box.js'
import {
  S_BROADCAST,
  S_INIT,
  S_READY,
  S_REFRESH,
  S_USE,
  S_WATCH,
  authSession,
  sessionNew
} from '../user/_.js'

const viewLoad = /*#__PURE__*/ loadDefault(() => import('./view.js')),
  renderNew = (session) => (modal, dom, done) => {
    const host = modal ? dom : $div('AuthBody'),
      // Replay the latest session result if it arrives before the view.
      [subscribe, emit] = hook(true),
      mount = (view) => view(session, subscribe, modal, host, done)
    if (!modal) $add(dom, host)
    const off = session[S_WATCH](
        (_, rows) => emit(rows),
        () => emit(null)
      ),
      drop = modal
        ? lazyDialog(host, viewLoad, mount)
        : lazyView(host, viewLoad, mount)
    return $un([off, drop], modal ? undefined : () => $rm(host))
  },
  dialogNew = (render, session) =>
    authBox(render.bind(null, true), session[S_READY]),
  render = /*#__PURE__*/ renderNew(authSession)

export const Auth = (dom, done) => render(false, dom, done),
  authDialog = /*#__PURE__*/ dialogNew(render, authSession),
  authOpen = (dom) => authDialog(dom)[0],
  // Local demos bind their own session and never replace application plugins.
  authBind = () => {
    const local = sessionNew(),
      mount = renderNew(local)
    return [
      (...args) => local[S_INIT](...args),
      (fn, fail) => local[S_WATCH](fn, fail),
      () => local[S_REFRESH](),
      (name) => local[S_BROADCAST](name),
      mount.bind(null, false),
      dialogNew(mount, local),
      (...plug_li) => local[S_USE](...plug_li)
    ]
  }

export default Auth

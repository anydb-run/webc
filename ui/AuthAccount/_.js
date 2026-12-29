import './_.styl'
import { lazySlot } from '../lazyMount/_.js'
import preload from '../preload/_.js'
import { ACCOUNT, PLUG_ACCOUNT } from '../user/_.js'

const [loadView, cachedView] = preload(
  async () => (await import('./view.js')).default
)

// Return a pluggable multi-account management tuple for Auth.
export default (renderAvatar) => {
  const mount = (
    switchAccount,
    signout,
    signoutAll,
    forget,
    mountSettings,
    list,
    plugin_li,
    page,
    run,
    edit,
    settingsOpen,
    host,
    un_li
  ) => {
    const apply = (render) =>
        render(
          renderAvatar,
          switchAccount,
          signout,
          signoutAll,
          forget,
          mountSettings,
          list,
          plugin_li,
          page,
          run,
          edit,
          settingsOpen
        ),
      cached = cachedView()
    if (cached) return apply(cached)
    lazySlot(host, un_li, loadView, apply)
  }
  return [ACCOUNT, PLUG_ACCOUNT, '', mount]
}

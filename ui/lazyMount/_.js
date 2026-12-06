import { $add, $btn, $on, $rm, $txt } from '@webc.site/web'

const C_ERR = 'Btn LoadErr'

// Dynamically import and mount a view module inside host with race protection and tap retry
export default (host, loader, onReady, errTextGet) => {
  if (!host || typeof loader !== 'function') return () => {}
  let active = true,
    child_un = null,
    un_err = null

  const clearErr = () => {
      un_err?.()
      un_err = null
    },
    clearHost = () => {
      while (host.children?.length) $rm(host, host.children[0])
    },
    run = async () => {
      clearErr()
      child_un?.()
      child_un = null
      clearHost()
      try {
        const mod = await loader()
        if (!active) return
        child_un = mod?.default?.(host) ?? null
        onReady?.()
      } catch {
        if (!active) return
        const btn = $btn(C_ERR)
        $txt(btn, errTextGet?.() || 'Failed to load, tap to retry')
        $add(host, btn)
        un_err = $on(btn, 'tap', run)
        onReady?.()
      }
    }

  void run()

  return () => {
    active = false
    clearErr()
    child_un?.()
    child_un = null
    clearHost()
  }
}

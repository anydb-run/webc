import { $add, $btn, $on, $txt } from '@webc.site/web'

const C_ERR = 'LoadErr'

// Dynamically import component demo module with graceful retry on load failure
export const sandboxMount = (host, loader, onReady, errTextGet) => {
  let active = true,
    child_un = null,
    un_err = null

  const clearErr = () => {
      un_err?.()
      un_err = null
    },
    run = async () => {
      clearErr()
      host.replaceChildren()
      try {
        const mod = await loader()
        if (!active) return
        child_un = mod.default?.(host) ?? null
        onReady?.()
      } catch {
        if (!active) return
        const btn = $btn('Btn ' + C_ERR)
        $txt(btn, errTextGet?.() || 'Failed to load, tap to retry')
        $add(host, btn)
        un_err = $on(btn, 'tap', run)
        onReady?.()
      }
    }

  run()

  return () => {
    active = false
    clearErr()
    child_un?.()
    child_un = null
    host.replaceChildren()
  }
}

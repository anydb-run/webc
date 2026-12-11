import '../Load/_.js'
import {
  $add,
  $attr,
  $btn,
  $clear,
  $div,
  $on,
  $rm,
  $span,
  $txt,
  $un
} from '../dom/_.js'

const C_LOAD_BOX = 'LoadBox',
  C_LOAD = 'Load',
  C_ERR = 'Btn LoadErr'

// Dynamically import and mount a view module inside host with loading indicator, race protection, and tap retry
export default (host, loader, { onReady = null, errTextGet = null } = {}) => {
  if (!host || typeof loader !== 'function') return () => {}
  let active = true,
    child_un = null,
    un_err = null

  const clearErr = () => {
      un_err?.()
      un_err = null
    },
    run = async () => {
      clearErr()
      child_un?.()
      child_un = null
      $clear(host)
      const loading = $div(C_LOAD_BOX)
      $attr(loading, 'role', 'status')
      $attr(loading, 'aria-busy', 'true')
      $add(loading, $span(C_LOAD))
      $add(host, loading)
      try {
        const mod = await loader()
        if (!active) return
        $rm(host, loading)
        child_un = mod?.default?.(host) ?? null
        onReady?.()
      } catch {
        if (!active) return
        $rm(host, loading)
        const btn = $btn(C_ERR)
        $txt(btn, errTextGet?.() || 'Failed to load, tap to retry')
        $add(host, btn)
        un_err = $on(btn, 'tap', run)
        onReady?.()
      }
    }

  void run()

  return $un(
    [
      () => {
        active = false
      },
      clearErr,
      () => {
        child_un?.()
        child_un = null
      }
    ],
    () => $clear(host)
  )
}

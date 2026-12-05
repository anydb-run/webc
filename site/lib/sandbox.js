// Dynamically import component demo module and guarantee cleanup on unmount
export const sandboxMount = (host, loader) => {
  let active = true,
    child_un = null

  const run = async () => {
    const mod = await loader()
    if (!active) return
    child_un = mod.default?.(host) ?? null
  }
  run()

  return () => {
    active = false
    child_un?.()
    child_un = null
    host.textContent = ''
  }
}

const pending = /*#__PURE__*/ new WeakSet()

export default async (open) => {
  if (pending.has(open)) return
  pending.add(open)
  try {
    await open()
  } catch {
    // Closing the dialog must not replace the original RPC error.
  } finally {
    pending.delete(open)
  }
}

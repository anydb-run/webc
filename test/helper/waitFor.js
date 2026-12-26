// Dynamic imports can span multiple event loop turns on a cold filesystem.
export default async (readValue, label) => {
  const deadline = Bun.nanoseconds() + 2e9
  for (;;) {
    const value = readValue()
    if (value) return value
    if (Bun.nanoseconds() >= deadline)
      throw new Error('Timed out waiting for ' + label)
    await Bun.sleep(1)
  }
}

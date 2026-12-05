// Write text to the system clipboard in browser environments
export const clipWrite = (text) =>
  globalThis.navigator?.clipboard?.writeText(text)

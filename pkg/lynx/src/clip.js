// Write text to the host clipboard via Lynx NativeModules bridge
export const clipWrite = (text) =>
  globalThis.NativeModules?.bridge?.send?.('clipboard:write', text)

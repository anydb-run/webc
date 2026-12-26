const OPTIONS = { builtins: ['js-string'], importedStringConstants: "'" },
  FIELD_SIZE = 3213,
  TTL_MS = 55000,
  bind = (instance) => {
    instance.exports.__start()
    wasm = instance.exports
  },
  load = async () => {
    try {
      const url = new URL('./captcha_verify_bg.wasm', import.meta.url),
        { instance } = await WebAssembly.instantiateStreaming(
          fetch(url),
          {},
          OPTIONS
        )
      bind(instance)
    } finally {
      pending = undefined
    }
  },
  init = async () => {
    if (!wasm) await (pending ??= load())
  },
  takeField = (ticket) => {
    const ptr = wasm.take_field(ticket)
    return new Uint8Array(wasm.memory.buffer, ptr, FIELD_SIZE).slice()
  }

let wasm, pending

export const initSync = (bytes) => {
    if (!wasm)
      bind(new WebAssembly.Instance(new WebAssembly.Module(bytes, OPTIONS), {}))
  },
  create = () => {
    const id = crypto.getRandomValues(new Uint8Array(16)),
      entropy = crypto.getRandomValues(new Uint8Array(32)),
      ticket = wasm.issue(...new BigUint64Array(entropy.buffer))
    const hint = new Blob([wasm.take_hint(ticket)], { type: 'image/svg+xml' }),
      challenge = [id.slice(), hint, takeField(ticket)],
      expires = Date.now() + TTL_MS
    let used = false
    const verify = (answer) => {
      if (used) return false
      used = true
      if (
        Date.now() >= expires ||
        !(answer instanceof Uint8Array) ||
        answer.length < 22 ||
        answer.length > 1195 ||
        !id.every((byte, i) => answer[i] === byte)
      )
        return false
      const ptr = wasm.answer_buf()
      new Uint8Array(wasm.memory.buffer, ptr, answer.length).set(answer)
      return Boolean(wasm.verify(ticket, answer.length))
    }
    return [challenge, verify, expires]
  }

export default init

import {
  TTL_MS,
  MIN_ELAPSED_MS,
  FIELD_SIZE,
  ID_SIZE,
  MIN_ANSWER_SIZE,
  MAX_ANSWER_SIZE
} from './rules.js'

const bind = (instance) => {
    instance.exports.__start()
    wasm = instance.exports
  },
  load = async () => {
    try {
      const url = new URL('./captcha.wasm', import.meta.url),
        { instance } = await WebAssembly.instantiateStreaming(fetch(url))
      bind(instance)
    } finally {
      pending = undefined
    }
  },
  verifier = (id, ticket) => (answer, elapsed_ms) => {
    // Consume the handle even when the host rejects before entering Wasm.
    const current = ticket
    ticket = undefined
    if (
      !current ||
      !Number.isFinite(elapsed_ms) ||
      elapsed_ms < MIN_ELAPSED_MS ||
      elapsed_ms >= TTL_MS ||
      !(answer instanceof Uint8Array) ||
      answer.length < MIN_ANSWER_SIZE ||
      answer.length > MAX_ANSWER_SIZE
    )
      return false
    for (let i = 0; i < ID_SIZE; ++i) if (answer[i] !== id[i]) return false
    const ptr = wasm.answer_buf()
    new Uint8Array(wasm.memory.buffer, ptr, answer.length).set(answer)
    // The bounded positive interval truncates to whole milliseconds at the i32 ABI.
    return Boolean(wasm.verify(current, answer.length, elapsed_ms))
  },
  init = async () => {
    if (!wasm) await (pending ??= load())
  }

let wasm, pending

export const initSync = (bytes) => {
    if (!wasm) bind(new WebAssembly.Instance(new WebAssembly.Module(bytes), {}))
  },
  create = () => {
    const id = crypto.getRandomValues(new Uint8Array(ID_SIZE)),
      entropy = crypto.getRandomValues(new Uint8Array(32)),
      ticket = wasm.issue(...new BigUint64Array(entropy.buffer)),
      packet = new Uint8Array(ID_SIZE + FIELD_SIZE),
      ptr = wasm.take_field(ticket)
    // Keep the private ID valid after the worker transfers the whole packet.
    packet.set(id)
    packet.set(new Uint8Array(wasm.memory.buffer, ptr, FIELD_SIZE), ID_SIZE)
    return [packet, verifier(id, ticket)]
  }

export default init

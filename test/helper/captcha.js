import { readFileSync } from 'node:fs'
import { create, initSync } from '../../public/captcha/captcha_verify.js'

// Track the same ship from slot 0 to slot 4 after its second hit.
export const flight = new Uint8Array(39).fill(137).fill(247, 26),
  fixedEntropy = () => {
    let id = 0x15
    return (bytes) => {
      if (bytes.length === 16) return bytes.fill(id++)
      bytes.fill(0x42)
      // Pin the target to the first ship, preserving the layout and route.
      new DataView(bytes.buffer, bytes.byteOffset).setBigUint64(8, 3n, true)
      return bytes
    }
  },
  wasmInit = () =>
    initSync(
      readFileSync(
        new URL('../../public/captcha/captcha_verify_bg.wasm', import.meta.url)
      )
    )

let board
export const challenge = (seed = 1) => {
    if (!board) {
      wasmInit()
      board = create()[0].slice(1)
      // Use the same route seed as the worker fixture.
      board[1].fill(0x42, 0, 8)
    }
    return [Array(16).fill(seed), ...board]
  },
  canvasShim = (dom) => {
    const { createElement, defaultView: win } = dom,
      requests = new Map()
    let id = 0
    dom.createElement = (tag) => {
      const el = createElement(tag)
      if (tag === 'img') el.decode = async () => {}
      if (tag === 'canvas') {
        el.getContext = () => ({
          createImageData: (w, h) => ({
            data: new Uint8ClampedArray(w * h * 4)
          }),
          putImageData: (image) => {
            el.paints = (el.paints ?? 0) + 1
            el.pixels = image.data
            el.paintedAt = performance.now()
          }
        })
      }
      return el
    }
    win.requestAnimationFrame = (fn) => {
      requests.set(++id, fn)
      return id
    }
    win.cancelAnimationFrame = (n) => requests.delete(n)
    return (now) => {
      for (const [n, fn] of [...requests]) {
        requests.delete(n)
        fn(now)
      }
    }
  }

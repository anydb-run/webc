import { readFileSync } from 'node:fs'
import {
  AIM_CENTER,
  HP,
  SHOT_GAP,
  MIN_ELAPSED_MS,
  TICK_MS,
  TRIGGER,
  ROUND_GAP
} from '../../ui/Captcha3d/js/rules.js'
import { challengeRead } from '../../ui/Captcha/js/contract.js'
import { create, initSync } from '../../backend/Captcha/runtime/verify.js'

// One private target per round for the deterministic ticket.
const FLIGHT_LANES = [10, 97, 75, 10, 32, 75],
  span = (HP - 1) * SHOT_GAP,
  cycle = span + ROUND_GAP
export const flight = Uint8Array.from(
    { length: MIN_ELAPSED_MS / TICK_MS + 1 },
    (_, t) => {
      if (!t) return AIM_CENTER
      const age = (t - 1) % cycle,
        aim = FLIGHT_LANES[Math.floor((t - 1) / cycle)]
      return age <= span && age % SHOT_GAP === 0 ? aim | TRIGGER : aim
    }
  ),
  flight_ms = MIN_ELAPSED_MS + TICK_MS / 2,
  fixedEntropy = () => {
    let id = 0x15
    return (bytes) => {
      if (bytes.length === 16) return bytes.fill(id++)
      bytes.fill(0x42)
      // Fix the target sequence independently of the route.
      new DataView(bytes.buffer, bytes.byteOffset).setBigUint64(8, 3n, true)
      return bytes
    }
  },
  wasmInit = () =>
    initSync(
      readFileSync(
        new URL('../../backend/Captcha/runtime/captcha.wasm', import.meta.url)
      )
    )

let board
export const challenge = (seed = 1) => {
    if (!board) {
      wasmInit()
      board = challengeRead(create()[0].buffer)[1]
      // Use the same route seed as the worker fixture.
      board.fill(0x42, 0, 8)
    }
    return [new Uint8Array(16).fill(seed), board]
  },
  canvasShim = (dom) => {
    const { createElement, defaultView: win } = dom,
      requests = new Map()
    let id = 0
    gpuInstall()
    dom.createElement = (tag) => {
      const el = createElement(tag)
      if (tag === 'canvas')
        el.getContext = () => ({ canvas: el, configure() {}, unconfigure() {} })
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

// Exercise the actual async pipeline lifecycle. Zero layout size skips submission.
let saved
const gpuInstall = () => {
  saved ??= [globalThis.navigator, globalThis.GPUBufferUsage]
  globalThis.GPUBufferUsage = { UNIFORM: 1, STORAGE: 2, COPY_DST: 4 }
  globalThis.navigator = {
    gpu: {
      getPreferredCanvasFormat: () => 'bgra8unorm',
      requestAdapter: async () => ({
        requestDevice: async () => {
          const { promise, resolve } = Promise.withResolvers()
          return {
            lost: promise,
            destroy: resolve,
            createBuffer: () => ({ destroy() {} }),
            createShaderModule: () => ({}),
            createRenderPipelineAsync: async () => ({
              getBindGroupLayout() {}
            }),
            createBindGroup: () => ({})
          }
        }
      })
    }
  }
}
export const gpuRestore = () => {
  if (!saved) return
  ;[globalThis.navigator, globalThis.GPUBufferUsage] = saved
  saved = undefined
}

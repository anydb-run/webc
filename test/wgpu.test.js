import { afterEach, expect, test } from 'bun:test'
import { setImmediate as tick } from 'node:timers/promises'
import focus from '../ui/Word3d/js/focus.js'
import { FOCUS, STRENGTH, paramsMake } from '../ui/wgpu/draft/letter.js'
import lazyStage from '../ui/Stage3d/lazy.js'
import Stage3d from '../ui/Stage3d/_.js'
import {
  AXES,
  CONTACT_SHADOW,
  DRAFT_DURATION,
  GRID,
  LIQUID_FILL,
  SEAM_FADE,
  SEGMENT,
  draftTrack
} from '../ui/wgpu/draft/_.js'
import { stackPress } from '../ui/wgpu/draft/stack.js'
import {
  canvasSize,
  contextInit,
  dirtySync,
  textureMake
} from '../ui/wgpu/gpu.js'
import scopeMake from '../ui/wgpu/scope.js'
import { ADDITIVE, quadPipeline } from '../ui/wgpu/pipeline.js'
import { contourSpans, strokePath, tracePath } from '../ui/wgpu/geo/svgPath.js'
import loop, { NEXT, SKIP, STOP } from '../ui/wgpu/loop.js'
import { onDetach, onLeave } from '../ui/dom/detach.js'
import { pointDoc, pointHost, ndcOf, pointNdc } from '../ui/wgpu/point.js'
import targetMake from '../ui/wgpu/target.js'
import { makeDomShim } from './helper/dom.js'

const orig_doc = globalThis.document,
  orig_nav = globalThis.navigator,
  orig_win = globalThis.window,
  orig_io = globalThis.IntersectionObserver,
  orig_raf = globalThis.requestAnimationFrame,
  orig_caf = globalThis.cancelAnimationFrame,
  orig_mm = globalThis.matchMedia,
  orig_gpu = globalThis.GPUTextureUsage,
  orig_buf = globalThis.GPUBufferUsage

afterEach(() => {
  globalThis.navigator = orig_nav
  globalThis.document = orig_doc
  globalThis.window = orig_win
  globalThis.IntersectionObserver = orig_io
  globalThis.requestAnimationFrame = orig_raf
  globalThis.cancelAnimationFrame = orig_caf
  globalThis.matchMedia = orig_mm
  globalThis.GPUTextureUsage = orig_gpu
  globalThis.GPUBufferUsage = orig_buf
})

const envSetup = (reduced_matches = false) => {
  const dom = makeDomShim(),
    win_ev = new Map(),
    win = {
      visualViewport: {
        listeners: new Map(),
        addEventListener(t, fn) {
          const li = this.listeners.get(t) ?? []
          li.push(fn)
          this.listeners.set(t, li)
        },
        removeEventListener(t, fn) {
          const li = this.listeners.get(t) ?? []
          this.listeners.set(
            t,
            li.filter((f) => f !== fn)
          )
        },
        emit(t, e = {}) {
          for (const fn of [...(this.listeners.get(t) ?? [])]) fn(e)
        }
      },
      addEventListener(t, fn) {
        const li = win_ev.get(t) ?? []
        li.push(fn)
        win_ev.set(t, li)
      },
      removeEventListener(t, fn) {
        const li = win_ev.get(t) ?? []
        win_ev.set(
          t,
          li.filter((f) => f !== fn)
        )
      },
      emit(t, e = {}) {
        for (const fn of [...(win_ev.get(t) ?? [])]) fn(e)
      }
    },
    media_ev = [],
    reduced = {
      matches: reduced_matches,
      addEventListener: (_, fn) => media_ev.push(fn),
      removeEventListener: (_, fn) => {
        const i = media_ev.indexOf(fn)
        if (i >= 0) media_ev.splice(i, 1)
      },
      toggle: (next) => {
        reduced.matches = next
        for (const fn of [...media_ev]) fn()
      }
    },
    raf_q = new Map()
  let raf_seq = 0,
    io_cb,
    io_stopped = false
  dom.hidden = false
  dom.documentElement = dom.makeNode('html')
  globalThis.document = dom
  globalThis.window = win
  globalThis.matchMedia = () => reduced
  globalThis.requestAnimationFrame = (fn) => {
    const id = ++raf_seq
    raf_q.set(id, fn)
    return id
  }
  globalThis.cancelAnimationFrame = (id) => raf_q.delete(id)
  globalThis.IntersectionObserver = class {
    constructor(cb) {
      io_cb = cb
    }
    observe() {}
    disconnect() {
      io_stopped = true
    }
    takeRecords() {
      return []
    }
  }
  const flushRaf = (now) => {
      const list = [...raf_q.values()]
      raf_q.clear()
      for (const fn of list) fn(now)
    },
    intersect = (isIntersecting) => io_cb?.([{ isIntersecting }])
  return {
    dom,
    win,
    reduced,
    raf_q,
    flushRaf,
    intersect,
    isIoStopped: () => io_stopped
  }
}

test('loop gates Ready, pauses on reduced motion, and wakes sleep early with gap', async () => {
  const { dom, reduced, raf_q, flushRaf, intersect } = envSetup(false),
    host = dom.makeNode('button'),
    seen = [],
    states = [],
    wakes = [],
    [wake, stop] = loop(
      host,
      (dt, is_reduced, force) => {
        seen.push([dt, is_reduced, force])
        if (seen.length === 1) return NEXT
        if (seen.length === 2) return 10
        return STOP
      },
      (ready, is_reduced) => states.push([ready, is_reduced]),
      (gap) => wakes.push(gap)
    )
  expect(host.classList.contains('Ready')).toBe(false)
  intersect(true)
  expect(host.classList.contains('Ready')).toBe(true)
  expect(seen.length).toBe(1)
  expect(seen[0][2]).toBe(true)
  expect(raf_q.size).toBe(1)

  flushRaf(performance.now() + 16)
  expect(seen.length).toBe(2)
  expect(raf_q.size).toBe(0)

  wake()
  expect(wakes.length).toBe(1)
  expect(wakes[0]).toBeGreaterThanOrEqual(0)
  expect(wakes[0]).toBeLessThanOrEqual(10)
  expect(raf_q.size).toBe(1)

  flushRaf(performance.now() + 16)
  expect(seen.length).toBe(3)
  expect(raf_q.size).toBe(0)

  reduced.toggle(true)
  expect(states.at(-1)).toEqual([true, true])
  wake()
  expect(raf_q.size).toBe(0)

  stop()
  expect(host.classList.contains('Ready')).toBe(false)
  expect(states.at(-1)).toEqual([false, true])
})

test('a skipped frame keeps the fallback until the next successful wake', () => {
  const { dom, intersect, flushRaf, reduced } = envSetup(),
    host = dom.makeNode('div'),
    shown = () => host.classList.contains('Ready'),
    frames = [],
    [wake, un] = loop(host, (_, __, force) => {
      frames.push([force, shown()])
      return frames.length % 2 ? SKIP : STOP
    })
  intersect(true)
  expect(shown()).toBe(false)
  wake()
  flushRaf(10)
  expect(shown()).toBe(true)
  wake()
  flushRaf(20)
  expect(shown()).toBe(false)
  wake()
  flushRaf(30)
  expect(frames).toEqual([
    [true, false],
    [true, false],
    [false, true],
    [true, false]
  ])
  reduced.toggle(true)
  expect(shown()).toBe(false)
  expect(frames).toHaveLength(4)
  un()
})

const gpuMock = () => {
  const lost = Promise.withResolvers(),
    events = [],
    device = {
      lost: lost.promise,
      destroy: () => events.push('destroy')
    }
  globalThis.navigator = {
    gpu: {
      getPreferredCanvasFormat: () => 'rgba8unorm',
      requestAdapter: async () => {
        events.push('request')
        return { requestDevice: async () => device }
      }
    }
  }
  return [events, lost.resolve]
}

test('Stage3d defers allocation and releases a lost device only once', async () => {
  const { dom, reduced } = envSetup(true),
    [events, lose] = gpuMock(),
    un = Stage3d(
      dom.makeNode('div'),
      () => [],
      async () => [() => {}, () => events.push('render')],
      () => () => events.push('animate')
    )
  expect(events).toEqual([])
  reduced.toggle(false)
  await tick()
  expect(events).toEqual(['request'])
  lose()
  await tick()
  un()
  un()
  expect(events).toEqual(['request', 'animate', 'render', 'destroy'])
})

test('device loss during init releases immediately without detaching a replacement canvas', async () => {
  envSetup()
  const [events, lose] = gpuMock(),
    pending = Promise.withResolvers(),
    context = {
      configure: () => {},
      unconfigure: () => events.push('drop')
    },
    canvas = { getContext: () => context },
    un = Stage3d(
      { firstElementChild: canvas },
      () => [],
      async (device, target) => {
        const [, , drop] = contextInit(device, target)
        await pending.promise
        return [() => {}, drop]
      },
      () => events.push('late')
    )
  await tick()
  lose()
  await tick()
  expect(events).toEqual(['request', 'destroy'])
  un()
  const [, , drop] = contextInit({}, canvas)
  pending.resolve()
  await tick()
  expect(events).toEqual(['request', 'destroy'])
  drop()
  expect(events.at(-1)).toBe('drop')
})

test('Stage3d restores the static state when drawing fails', async () => {
  const { dom, intersect, flushRaf, isIoStopped } = envSetup(),
    [events] = gpuMock(),
    host = dom.makeNode('div'),
    un = Stage3d(
      host,
      () => [],
      async () => [
        (force) => {
          if (!force) throw Error('lost surface')
        },
        () => events.push('render')
      ],
      (el, _, frame) =>
        loop(el, (dt, reduced, force) => (frame(force) ? NEXT : SKIP))[1]
    )
  await tick()
  intersect(true)
  expect(host.classList.contains('Ready')).toBe(true)
  flushRaf(16)
  expect(host.classList.contains('Ready')).toBe(false)
  expect(isIoStopped()).toBe(true)
  un()
  expect(events).toEqual(['request', 'render', 'destroy'])
})

test('pointHost and pointDoc coalesce layout reads and reset on blur, leave, and cancel', () => {
  const { dom, win } = envSetup(false),
    host = dom.makeNode('button'),
    child = dom.makeNode('canvas')
  host.append(child)
  host.disabled = false
  let rect_reads = 0
  host.getBoundingClientRect = () => {
    ++rect_reads
    return { left: 100, top: 100, width: 200, height: 200 }
  }

  const moves = []
  let resets = 0,
    wakes = 0
  const [locateHost, stopHost] = pointHost(
    host,
    (rect, pt, fresh) => moves.push([rect.left, pt.clientX, fresh]),
    () => ++resets,
    () => ++wakes
  )
  expect(locateHost(false)).toBeNull()
  expect(rect_reads).toBe(0)

  dom.emit('pointerrawupdate', {
    target: child,
    clientX: 150,
    clientY: 160,
    isPrimary: true,
    pointerType: 'mouse'
  })
  dom.emit('pointerrawupdate', {
    target: child,
    clientX: 170,
    clientY: 180,
    isPrimary: true,
    pointerType: 'mouse'
  })
  const rect = locateHost(false)
  expect(rect.width).toBe(200)
  expect(rect_reads).toBe(1)
  expect(moves).toEqual([[100, 170, true]])

  // Repeated coordinates on doc listener should not mark fresh.
  const doc_moves = []
  let doc_resets = 0,
    doc_shifts = 0
  const [locateDoc, stopDoc] = pointDoc(
    host,
    (_r, pt, fresh) => doc_moves.push([pt.clientX, fresh]),
    () => ++doc_resets,
    () => ++wakes,
    () => ++doc_shifts
  )
  const ev = {
    target: dom.body,
    clientX: 320,
    clientY: 120,
    isPrimary: true,
    pointerType: 'mouse'
  }
  dom.emit('pointerrawupdate', ev)
  locateDoc(false)
  dom.emit('pointerrawupdate', ev)
  locateDoc(false)
  expect(doc_moves).toEqual([
    [320, true],
    [320, false]
  ])

  win.emit('scroll')
  expect(doc_shifts).toBe(1)
  // Touch outside host resets pointHost without firing onMove.
  dom.emit('pointerrawupdate', {
    target: child,
    clientX: 160,
    clientY: 160,
    isPrimary: true,
    pointerType: 'touch'
  })
  expect(resets).toBe(1)

  win.emit('blur')
  expect(doc_resets).toBe(1)

  // Resizing a stationary logo must not synthesize a move after the pointer left.
  win.emit('resize')
  expect(locateHost(true).width).toBe(200)
  expect(moves).toHaveLength(1)
  stopHost()
  stopDoc()
  expect(wakes).toBeGreaterThan(0)
})

test('targetMake reuses MSAA textures, recreates on resize, and releases on flat or drop', () => {
  globalThis.GPUTextureUsage = { RENDER_ATTACHMENT: 16 }
  const created = [],
    destroyed = [],
    canvas = { width: 128, height: 128 },
    device = {
      createTexture: (desc) => {
        const tex = {
          width: desc.size[0],
          height: desc.size[1],
          format: desc.format,
          createView: () => ({ tex }),
          destroy: () => destroyed.push(tex)
        }
        created.push(tex)
        return tex
      }
    },
    context = {
      canvas,
      getCurrentTexture: () => ({ createView: () => 'swap' })
    },
    encoder = { beginRenderPass: (desc) => desc },
    [begin, drop] = targetMake(device, context, 'bgra8unorm')

  const p1 = begin(encoder, false)
  expect(created.length).toBe(2)
  expect(p1.colorAttachments[0].resolveTarget).toBe('swap')

  begin(encoder, false)
  expect(created.length).toBe(2)
  expect(destroyed.length).toBe(0)

  canvas.height = 256
  begin(encoder, false)
  expect(destroyed.length).toBe(2)
  expect(created.length).toBe(4)

  const pf = begin(encoder, true)
  expect(destroyed.length).toBe(4)
  expect(pf.colorAttachments[0].view).toBe('swap')

  begin(encoder, false)
  expect(created.length).toBe(6)
  drop()
  expect(destroyed.length).toBe(6)

  const [direct, release] = targetMake(device, context, 'bgra8unorm', 1)
  const pass = direct(encoder)
  expect(pass.colorAttachments[0].view).toBe('swap')
  expect(pass.colorAttachments[0].resolveTarget).toBeUndefined()
  expect(pass.depthStencilAttachment.view.tex).toBe(created[6])
  direct(encoder)
  expect(created.length).toBe(7)
  release()
  expect(destroyed.length).toBe(7)
})

test('Stage3d ignores a companion rejection after unmount', async () => {
  const { dom } = envSetup(),
    [events] = gpuMock(),
    pending = Promise.withResolvers(),
    un = Stage3d(
      dom.makeNode('div'),
      () => [],
      async () => [() => {}, () => events.push('release')],
      () => events.push('late'),
      () => pending.promise
    )
  await tick()
  un()
  pending.reject(Error('cancelled'))
  await tick()
  expect(events).toEqual(['request', 'release', 'destroy'])
})

test('Stage3d syncs only submitted frames and isolates a failed companion', async () => {
  const { dom } = envSetup(),
    [events] = gpuMock(),
    pose = [],
    un = Stage3d(
      dom.makeNode('div'),
      () => pose,
      async () => [(force) => force, () => events.push('release')],
      (el, state, frame) => {
        frame(false)
        frame(true)
        frame(true)
      },
      async (device, el, state) => [
        () => {
          events.push(state === pose ? 'sync' : 'stale')
          throw Error('lost wordmark')
        },
        () => events.push('drop'),
        () => events.push('hide')
      ]
    )
  await tick()
  expect(events).toEqual(['request', 'hide', 'sync', 'hide', 'drop'])
  un()
  expect(events).toEqual([
    'request',
    'hide',
    'sync',
    'hide',
    'drop',
    'release',
    'destroy'
  ])
})

test('canvasSize clamps to maxTextureDimension2D and respects min_size', () => {
  const canvas = { width: 0, height: 0 },
    device = { limits: { maxTextureDimension2D: 1024 } }
  canvasSize(canvas, device, 200, 100, 3)
  expect([canvas.width, canvas.height]).toEqual([600, 300])
  canvasSize(canvas, device, 2000, 500, 2)
  expect([canvas.width, canvas.height]).toEqual([1024, 256])
  canvasSize(canvas, device, 1, 1, 0.5, 64)
  expect([canvas.width, canvas.height]).toEqual([64, 64])
})

test('Stage3d initializes render and companion in parallel and drops primary target on hide', async () => {
  const { dom } = envSetup(),
    [events] = gpuMock(),
    primary = Promise.withResolvers(),
    un = Stage3d(
      dom.makeNode('div'),
      () => [],
      async () => {
        events.push('render_start')
        await primary.promise
        return [
          () => true,
          () => events.push('release'),
          () => events.push('drop_primary')
        ]
      },
      (el, _pose, _frame, hide) => {
        hide()
      },
      async () => {
        events.push('comp_start')
        return [
          () => {},
          () => events.push('comp_release'),
          () => events.push('comp_hide')
        ]
      }
    )
  await tick()
  expect(events).toEqual(['request', 'comp_start', 'render_start'])
  primary.resolve()
  await tick()
  expect(events).toEqual([
    'request',
    'comp_start',
    'render_start',
    'drop_primary',
    'comp_hide'
  ])
  un()
})

test('the wordmark spring sleeps with a fractional pointer and after exit', () => {
  const { dom } = envSetup(),
    host = dom.makeNode('div'),
    params = paramsMake(),
    brief = dom.makeNode('div'),
    [step, stop, reset] = focus(host, params, () => {}, undefined, brief),
    settle = () => {
      for (let i = 0; i < 90; ++i) step(1 / 60)
      expect(step(1 / 60)).toBe(false)
    }
  host.getBoundingClientRect = () => ({ left: 0, width: 100 })
  dom.emit('pointerrawupdate', {
    target: host,
    clientX: 30,
    clientY: 10,
    isPrimary: true,
    pointerType: 'mouse'
  })
  settle()
  expect(params[STRENGTH]).toBe(1)
  expect(params[FOCUS]).toBeCloseTo(0.3)
  brief.getBoundingClientRect = () => ({ left: 10, width: 200 })
  dom.emit('pointerrawupdate', {
    target: brief,
    clientX: 160,
    clientY: 45,
    isPrimary: true,
    pointerType: 'mouse'
  })
  settle()
  expect(params[FOCUS]).toBeCloseTo(0.75)
  reset()
  settle()
  expect(params[STRENGTH]).toBe(0)
  stop()
})

test('failed primary init releases a late wordmark without starting either loop', async () => {
  const { dom } = envSetup(),
    [events] = gpuMock(),
    pending = Promise.withResolvers(),
    un = Stage3d(
      dom.makeNode('div'),
      () => [],
      async () => {
        throw Error('shader failed')
      },
      () => events.push('late'),
      () => pending.promise
    )
  await tick()
  pending.resolve([
    () => {},
    () => events.push('release'),
    () => events.push('reset')
  ])
  await tick()
  un()
  expect(events).toEqual(['request', 'destroy', 'reset', 'release'])
})

test('targetMake sizes MSAA attachments from the swapchain texture instead of canvas attributes', () => {
  globalThis.GPUTextureUsage = { RENDER_ATTACHMENT: 1 }
  let tex_w = 128,
    tex_h = 64
  const made = [],
    destroyed = [],
    device = {
      createTexture: ({ size, format }) => {
        const tex = {
          width: size[0],
          height: size[1],
          format,
          createView: () => ({}),
          destroy: () => destroyed.push([format, size[0], size[1]])
        }
        made.push([format, size[0], size[1]])
        return tex
      }
    },
    context = {
      canvas: { width: 300, height: 150 },
      getCurrentTexture: () => ({
        width: tex_w,
        height: tex_h,
        createView: () => ({})
      })
    },
    encoder = { beginRenderPass: (desc) => desc },
    [begin, drop] = targetMake(device, context, 'bgra8unorm')
  begin(encoder, false)
  expect(made).toEqual([
    ['bgra8unorm', 128, 64],
    ['depth16unorm', 128, 64]
  ])
  tex_w = 256
  tex_h = 128
  begin(encoder, false)
  expect(destroyed).toEqual([
    ['bgra8unorm', 128, 64],
    ['depth16unorm', 128, 64]
  ])
  expect(made.slice(2)).toEqual([
    ['bgra8unorm', 256, 128],
    ['depth16unorm', 256, 128]
  ])
  drop()
})

test('draftTrack stages outline, hatch, extrude and fill monotonically', () => {
  expect(draftTrack(0)).toEqual([0, 0, 0, 0])
  expect(draftTrack(1)).toEqual([1, 1, 1, 1])
  let prev = [0, 0, 0, 0]
  for (let i = 1; i <= 20; ++i) {
    const cur = draftTrack(i / 20)
    for (let j = 0; j < 4; ++j) {
      expect(cur[j]).toBeGreaterThanOrEqual(prev[j])
      expect(cur[j]).toBeLessThanOrEqual(1)
    }
    prev = cur
  }
  const [outline, hatch, extrude, fill] = draftTrack(0.45)
  expect(outline).toBe(1)
  expect(hatch).toBeGreaterThan(0)
  expect(extrude).toBe(0)
  expect(fill).toBe(0)
  expect(DRAFT_DURATION).toBeGreaterThan(0)
  expect(SEGMENT).toContain('fn segment(')
  expect(AXES).toContain('fn axesDraft(')
  expect(GRID).toContain('fn gridDraft(')
  expect(LIQUID_FILL).toContain('fn liquidFill(')
  expect(SEAM_FADE).toContain('fn seamFade(')
  expect(CONTACT_SHADOW).toContain('fn contactShadow(')
})

test('stackPress closes top-down and omits cap impact when disabled', () => {
  expect(stackPress(0)).toEqual([1, 1, 1, 0])
  const [low_end, up_end, cap_end, imp_end] = stackPress(1)
  expect([low_end, up_end, cap_end]).toEqual([0, 0, 0])
  expect(Math.abs(imp_end)).toBeLessThan(0.1)
  expect(Math.abs(stackPress(1.2)[3])).toBeLessThan(0.01)

  const [low_mid, up_mid, cap_mid] = stackPress(0.45)
  expect(up_mid).toBeLessThan(low_mid)
  expect(low_mid).toBeLessThan(cap_mid)

  const [, , , imp_upper] = stackPress(0.57)
  expect(imp_upper).toBeGreaterThan(0)
  const [, , , imp_nocap] = stackPress(0.97, 0, 0.5, 0.2, 0.7, 1, 1)
  expect(Math.abs(imp_nocap)).toBeLessThan(0.01)
  const [, , , imp_cap] = stackPress(0.97, 0, 0.5, 0.2, 0.7, 0.4, 0.94)
  expect(imp_cap).toBeGreaterThan(Math.abs(imp_nocap))
})

test('Stage3d consumes a pre-warmed adapter once and requests a fresh one on remount', async () => {
  const { dom } = envSetup(),
    [events] = gpuMock(),
    pre_device = {
      lost: new Promise(() => {}),
      destroy: () => events.push('pre_destroy')
    }
  globalThis._gpu = Promise.resolve({
    requestDevice: async () => {
      events.push('pre_device')
      return pre_device
    }
  })
  const un1 = Stage3d(
    dom.makeNode('div'),
    () => [],
    async () => [() => {}, () => {}],
    () => () => {}
  )
  await tick()
  expect(events).toEqual(['pre_device'])
  expect(globalThis._gpu).toBeUndefined()
  un1()

  const un2 = Stage3d(
    dom.makeNode('div'),
    () => [],
    async () => [() => {}, () => {}],
    () => () => {}
  )
  await tick()
  expect(events).toEqual(['pre_device', 'pre_destroy', 'request'])
  un2()
})

test('Stage3d mounts JS fallback img only on reduced motion, missing GPU, failure, or lost device', async () => {
  const { dom, reduced } = envSetup(true),
    host = dom.makeNode('div'),
    hasImg = (el) =>
      el.children.some(
        (c) => c.tagName === 'IMG' && c.className === 'StageFallback'
      ),
    url = 'data:image/svg+xml,<svg/>'
  globalThis.navigator = {}
  const un_red = Stage3d(
    host,
    () => [],
    async () => [() => {}, () => {}],
    () => () => {},
    undefined,
    url
  )
  expect(hasImg(host)).toBe(true)
  reduced.toggle(false)
  await tick()
  expect(hasImg(host)).toBe(true)
  un_red()
  expect(hasImg(host)).toBe(false)

  const host2 = dom.makeNode('div'),
    [, lose] = gpuMock(),
    un_gpu = Stage3d(
      host2,
      () => [],
      async () => [() => {}, () => {}],
      () => () => {},
      undefined,
      url
    )
  expect(hasImg(host2)).toBe(false)
  await tick()
  expect(hasImg(host2)).toBe(false)
  lose()
  await tick()
  expect(hasImg(host2)).toBe(true)
  un_gpu()
  expect(hasImg(host2)).toBe(false)
})

test('dirtySync tracks Float32 changes in place without skipping updates', () => {
  const last = new Float32Array(4).fill(NaN),
    next = new Float32Array([1, 2, 3, 4])
  expect(dirtySync(last, next)).toBe(true)
  expect(Array.from(last)).toEqual([1, 2, 3, 4])
  expect(dirtySync(last, next)).toBe(false)
  next[2] = 9
  expect(dirtySync(last, next, 0, 2)).toBe(false)
  expect(dirtySync(last, next, 2, 4)).toBe(true)
  expect(last[2]).toBe(9)
})

test('quadPipeline creates a single-sample triangle-strip pipeline with custom blend', async () => {
  let captured
  const bind_group = { id: 'bg' },
    pass = {
      pipeline: null,
      group: null,
      setPipeline(p) {
        this.pipeline = p
      },
      setBindGroup(idx, g) {
        this.group = [idx, g]
      }
    },
    device = {
      createRenderPipelineAsync: async (desc) => {
        captured = desc
        return { getBindGroupLayout: () => 'layout' }
      },
      createBindGroup: (desc) => ({ ...bind_group, desc })
    },
    bind = await quadPipeline(
      device,
      'bgra8unorm',
      'mod',
      [{ binding: 0, resource: {} }],
      ADDITIVE
    )
  expect(captured.multisample.count).toBe(1)
  expect(captured.primitive.topology).toBe('triangle-strip')
  expect(captured.depthStencil).toBeUndefined()
  expect(captured.fragment.targets[0].blend).toEqual(ADDITIVE)
  bind(pass)
  expect(pass.group[0]).toBe(0)
})

test('svgPath helpers handle single/multiple contours and Safari zero-length caps', () => {
  const { dom } = envSetup()
  expect(contourSpans(1)).toEqual([[0, 1]])
  const two = contourSpans(2)
  expect(two).toHaveLength(2)
  expect(two[0]).toEqual([0, 0.68])
  expect(two[1][0]).toBeCloseTo(0.72)
  expect(two[1][1]).toBeCloseTo(0.28)
  const p = strokePath('M0 0L1 1')
  expect(p.getAttribute('pathLength')).toBe(1)
  tracePath(p, 0)
  expect(p.style.opacity).toBe(0)
  expect(p.style.strokeDasharray).toBe('1 2')
  tracePath(p, 0.5)
  expect(p.style.opacity).toBe(1)
  expect(p.style.strokeDashoffset).toBeCloseTo(0.5)
  tracePath(p, 1)
  expect(p.style.strokeDasharray).toBe('none')
  expect(p.style.strokeDashoffset).toBe(0)
})

test('onDetach fires once after a connected node leaves and disconnects when empty', () => {
  const { dom } = envSetup(),
    orig_mo = globalThis.MutationObserver
  let mo_cb,
    disconnected = 0
  globalThis.MutationObserver = class {
    constructor(cb) {
      mo_cb = cb
    }
    observe() {}
    disconnect() {
      ++disconnected
    }
  }
  try {
    const el = dom.makeNode('div')
    el.isConnected = false
    let fired = 0
    const off1 = onDetach(el, () => ++fired)
    mo_cb([{ addedNodes: [], removedNodes: [el] }])
    expect(fired).toBe(0)
    el.isConnected = true
    mo_cb([{ addedNodes: [el], removedNodes: [] }])
    el.isConnected = false
    mo_cb([{ addedNodes: [], removedNodes: [el] }])
    expect(fired).toBe(1)
    expect(disconnected).toBe(1)
    off1()

    const el2 = dom.makeNode('div')
    el2.isConnected = true
    const off2 = onDetach(el2, () => ++fired)
    off2()
    expect(disconnected).toBe(2)
    expect(fired).toBe(1)
  } finally {
    globalThis.MutationObserver = orig_mo
  }
})

test('Stage3d tears down on non-BFCache pagehide and ignores persisted pagehide', async () => {
  const { dom, win } = envSetup(),
    [events] = gpuMock(),
    un = Stage3d(
      dom.makeNode('div'),
      () => [],
      async () => [() => {}, () => events.push('render')],
      () => () => events.push('animate')
    )
  await tick()
  win.emit('pagehide', { persisted: true })
  expect(events).toEqual(['request'])
  win.emit('pagehide', { persisted: false })
  expect(events).toEqual(['request', 'animate', 'render', 'destroy'])
  un()
})

test('loop keeps ticking on reduced motion when pause_reduced is false and ndcOf maps Y-up', () => {
  const { dom, intersect, flushRaf } = envSetup(true),
    host = dom.makeNode('div')
  let ticks = 0
  const [, stop] = loop(
    host,
    () => {
      ++ticks
      return NEXT
    },
    undefined,
    undefined,
    false
  )
  intersect(true)
  flushRaf(16)
  expect(ticks).toBe(2)
  stop()

  expect(
    ndcOf(
      { left: 10, top: 20, width: 100, height: 200 },
      { clientX: 60, clientY: 70 }
    )
  ).toEqual([0, 0.5])
  let moved
  host.disabled = false
  host.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    width: 100,
    height: 100
  })
  const [locate, off] = pointNdc(
    host,
    (nx, ny) => {
      moved = [nx, ny]
    },
    () => {},
    () => {}
  )
  dom.emit('pointerrawupdate', {
    target: host,
    clientX: 100,
    clientY: 0,
    isPrimary: true,
    pointerType: 'mouse'
  })
  locate(false)
  expect(moved).toEqual([1, 1])
  off()
})

test('scopeMake disposes LIFO, rolls back on guard reject, and manages slots', async () => {
  const log = [],
    res = (name) => ({ destroy: () => log.push(name) }),
    [own, slot, dispose, guard] = scopeMake()
  own(res('a'))
  own(() => log.push('b'))
  const [get, set] = slot()
  const s1 = set(res('s1'))
  expect(get()).toBe(s1)
  set(res('s2'))
  expect(log).toEqual(['s1'])
  await expect(
    guard(async () => {
      own(res('c'))
      throw Error('boom')
    })
  ).rejects.toThrow('boom')
  expect(log).toEqual(['s1', 'c', 's2', 'b', 'a'])
  dispose()
  expect(log).toEqual(['s1', 'c', 's2', 'b', 'a'])
  own(res('late_own'))
  expect(set(res('late_slot'))).toBeUndefined()
  expect(log).toEqual(['s1', 'c', 's2', 'b', 'a', 'late_own', 'late_slot'])
})

test('targetMake destroys color attachment if depth attachment creation fails', () => {
  globalThis.GPUTextureUsage = { RENDER_ATTACHMENT: 16 }
  let count = 0
  const destroyed = [],
    device = {
      createTexture: ({ format }) => {
        if (++count === 2) throw Error('depth oom')
        const tex = {
          width: 64,
          height: 64,
          format,
          createView: () => ({}),
          destroy: () => destroyed.push(format)
        }
        return tex
      }
    },
    context = {
      canvas: { width: 64, height: 64 },
      getCurrentTexture: () => ({
        width: 64,
        height: 64,
        createView: () => ({})
      })
    },
    [begin] = targetMake(device, context, 'bgra8unorm')
  expect(() => begin({ beginRenderPass: () => ({}) }, false)).toThrow(
    'depth oom'
  )
  expect(destroyed).toEqual(['bgra8unorm'])
})

test('textureMake destroys texture when writeTexture throws', () => {
  globalThis.GPUTextureUsage = { TEXTURE_BINDING: 4, COPY_DST: 8 }
  const destroyed = [],
    device = {
      createTexture: ({ format }) => ({
        format,
        destroy: () => destroyed.push(format)
      }),
      queue: {
        writeTexture: () => {
          throw Error('upload failed')
        }
      }
    }
  expect(() => textureMake(device, 4, 4, new Uint8Array(64))).toThrow(
    'upload failed'
  )
  expect(destroyed).toEqual(['rgba8unorm'])
})

test('Stage3d reduced-motion detach unsubscribes media change before GPU request', async () => {
  const { dom, reduced } = envSetup(true),
    [events] = gpuMock(),
    un = Stage3d(
      dom.makeNode('div'),
      () => [],
      async () => [() => {}, () => {}],
      () => () => {}
    )
  un()
  reduced.toggle(false)
  await tick()
  expect(events).toEqual([])
})

test('onDetach skips re-entrantly unsubscribed callbacks and onLeave fires once', () => {
  const { dom, win } = envSetup(),
    orig_mo = globalThis.MutationObserver
  let mo_cb
  globalThis.MutationObserver = class {
    constructor(cb) {
      mo_cb = cb
    }
    observe() {}
    disconnect() {}
  }
  try {
    const el1 = dom.makeNode('div'),
      el2 = dom.makeNode('div')
    el1.isConnected = el2.isConnected = true
    let count1 = 0,
      count2 = 0,
      off2
    onDetach(el1, () => {
      ++count1
      off2()
    })
    off2 = onDetach(el2, () => {
      ++count2
    })
    el1.isConnected = el2.isConnected = false
    mo_cb([{ addedNodes: [], removedNodes: [el1, el2] }])
    expect(count1).toBe(1)
    expect(count2).toBe(0)

    const el3 = dom.makeNode('div')
    el3.isConnected = true
    let leave_count = 0
    onLeave(el3, () => ++leave_count)
    win.emit('pagehide', { persisted: false })
    el3.isConnected = false
    mo_cb([{ addedNodes: [], removedNodes: [el3] }])
    expect(leave_count).toBe(1)
  } finally {
    globalThis.MutationObserver = orig_mo
  }
})

test('lazy stages skip unavailable GPU and reduced motion, and drop late imports', async () => {
  const { dom, reduced } = envSetup(true),
    host = dom.makeNode('div'),
    pending = Promise.withResolvers(),
    event_li = [],
    scene = lazyStage(() => {
      event_li.push('load')
      return pending.promise
    }, 'logo.svg')
  globalThis.navigator = {}
  const un = scene(host)
  expect(host.children).toHaveLength(1)
  reduced.toggle(false)
  expect(event_li).toEqual([])
  un()
  expect(host.children).toHaveLength(0)

  gpuMock()
  reduced.toggle(true)
  const close = scene(host)
  expect(event_li).toEqual([])
  reduced.toggle(false)
  expect(event_li).toEqual(['load'])
  close()
  pending.resolve({
    default: () => {
      event_li.push('mount')
      return () => event_li.push('stop')
    }
  })
  await tick()
  expect(event_li).toEqual(['load'])
  const release = scene(host)
  await tick()
  release()
  release()
  expect(event_li).toEqual(['load', 'load', 'mount', 'stop'])
})

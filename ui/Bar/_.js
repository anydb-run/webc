import './_.styl'
import { $add, $div, $rm, $root, $style, $toggle } from '../dom/_.js'

const C_ROOT = 'Bar',
  C_FILL = 'BarFill',
  C_SHOW = 'Show',
  C_OUT = 'Out',
  DEFAULT_DELAY_MS = 200,
  TICK_MS = 160,
  FINISH_MS = 220,
  HIDE_MS = 260,
  MAX_PROG = 0.92,
  INIT_PROG = 0.18,
  INST_MAP = new WeakMap(),
  optParse = (opt_li) => {
    let delay = DEFAULT_DELAY_MS,
      host = null
    for (const [k, v] of opt_li) {
      if (k === BAR_DELAY) delay = Math.max(0, Number(v) || 0)
      else if (k === BAR_HOST) host = v
    }
    return [delay, host || $root()]
  },
  // Create or reuse one singleton progress bar controller per host container
  instGet = (host) => {
    let inst = INST_MAP.get(host)
    if (inst) return inst

    let count = 0,
      visible = false,
      prog = 0,
      delay_timer = null,
      tick_timer = null,
      finish_timer = null,
      hide_timer = null,
      root_el = null,
      fill_el = null

    const clearTimers = () => {
        if (delay_timer) {
          clearTimeout(delay_timer)
          delay_timer = null
        }
        if (tick_timer) {
          clearInterval(tick_timer)
          tick_timer = null
        }
        if (finish_timer) {
          clearTimeout(finish_timer)
          finish_timer = null
        }
        if (hide_timer) {
          clearTimeout(hide_timer)
          hide_timer = null
        }
      },
      progSet = (val) => {
        prog = val
        if (fill_el) {
          $style(fill_el, { transform: 'scaleX(' + val.toFixed(4) + ')' })
        }
      },
      ensureDom = () => {
        if (root_el) return
        root_el = $div(C_ROOT)
        fill_el = $div(C_FILL)
        $add(root_el, fill_el)
        $add(host, root_el)
      },
      dropDom = () => {
        if (!root_el) return
        $rm(host, root_el)
        root_el = null
        fill_el = null
        visible = false
        prog = 0
      },
      reveal = () => {
        delay_timer = null
        if (count <= 0) return
        ensureDom()
        visible = true
        $toggle(root_el, C_OUT, false)
        progSet(INIT_PROG)
        // Force a frame or immediate class toggle so CSS transition runs smoothly
        $toggle(root_el, C_SHOW, true)
        if (!tick_timer) {
          tick_timer = setInterval(() => {
            if (!visible || count <= 0) return
            const step = Math.max(0.008, (MAX_PROG - prog) * 0.16)
            progSet(Math.min(MAX_PROG, prog + step))
          }, TICK_MS)
        }
      },
      finish = () => {
        clearTimers()
        if (!visible || !root_el) {
          dropDom()
          return
        }
        progSet(1)
        finish_timer = setTimeout(() => {
          finish_timer = null
          if (count > 0 || !root_el) return
          $toggle(root_el, C_OUT, true)
          hide_timer = setTimeout(() => {
            hide_timer = null
            if (count > 0) return
            dropDom()
            INST_MAP.delete(host)
          }, HIDE_MS)
        }, FINISH_MS)
      },
      inc = (delay_ms) => {
        ++count
        if (finish_timer) {
          clearTimeout(finish_timer)
          finish_timer = null
        }
        if (hide_timer) {
          clearTimeout(hide_timer)
          hide_timer = null
        }
        if (visible && root_el) {
          $toggle(root_el, C_OUT, false)
          if (prog >= 1) progSet(INIT_PROG)
          return
        }
        if (delay_timer) return
        if (delay_ms <= 0) reveal()
        else delay_timer = setTimeout(reveal, delay_ms)
      },
      dec = () => {
        if (count <= 0) return
        --count
        if (count === 0) finish()
      },
      reset = () => {
        count = 0
        finish()
      }

    inst = [inc, dec, reset]
    INST_MAP.set(host, inst)
    return inst
  }

// Config keys and idempotent top progress bar APIs
export const BAR_DELAY = 1,
  BAR_HOST = 2,
  // Start a tracked loading task (delayed by 200ms by default) and return an idempotent done() handle
  barStart = (opt_li = []) => {
    const [delay_ms, host] = optParse(opt_li)
    if (!host) return () => {}
    const [inc, dec] = instGet(host)
    inc(delay_ms)
    let closed = false
    return () => {
      if (closed) return
      closed = true
      dec()
    }
  },
  // Wrap an async task with automatic delayed top progress bar
  barRun = async (fn, opt_li = []) => {
    const done = barStart(opt_li)
    try {
      return await fn()
    } finally {
      done()
    }
  },
  // Force finish and clear active progress bar on host
  barDone = (host = null) => {
    const target = host || $root()
    if (!target) return
    const inst = INST_MAP.get(target)
    if (inst) inst[2]()
  }

export default barStart

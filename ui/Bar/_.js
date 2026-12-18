import './_.styl'
import { $add, $div, $rm, $root, $style, $toggle } from '../dom/_.js'

const DEFAULT_DELAY_MS = 200,
  TICK_MS = 160,
  FINISH_MS = 220,
  HIDE_MS = 260,
  MAX_PROG = 0.92,
  INIT_PROG = 0.18,
  INST_MAP = new WeakMap(),
  barNew = (host) => {
    const task_set = new Set()
    let root, fill, progress, timer

    // Delay, progress, fade and removal never run at the same time.
    const paint = (value) => {
        progress = value
        $style(fill, { transform: 'scaleX(' + value.toFixed(4) + ')' })
      },
      tick = () => {
        const step = Math.max(0.008, (MAX_PROG - progress) * 0.16)
        paint(Math.min(MAX_PROG, progress + step))
        if (progress < MAX_PROG) timer = setTimeout(tick, TICK_MS)
      },
      reveal = () => {
        if (!root) {
          root = $div('Bar Show')
          fill = $div('BarFill')
          $add(root, fill)
          $add(host, root)
        }
        $toggle(root, 'Out', false)
        paint(INIT_PROG)
        timer = setTimeout(tick, TICK_MS)
      },
      remove = () => {
        $rm(root)
        INST_MAP.delete(host)
      },
      fade = () => {
        $toggle(root, 'Out', true)
        timer = setTimeout(remove, HIDE_MS)
      },
      finish = () => {
        clearTimeout(timer)
        if (!root) {
          INST_MAP.delete(host)
          return
        }
        paint(1)
        timer = setTimeout(fade, FINISH_MS)
      },
      start = (delay_ms) => {
        const done = () => {
          if (task_set.delete(done) && !task_set.size) finish()
        }
        task_set.add(done)
        if (task_set.size === 1) {
          clearTimeout(timer)
          if (root || delay_ms <= 0) reveal()
          else timer = setTimeout(reveal, delay_ms)
        }
        return done
      },
      reset = () => {
        if (!task_set.size) return
        task_set.clear()
        finish()
      },
      inst = [start, reset]
    INST_MAP.set(host, inst)
    return inst
  }

export const barStart = (delay_ms = DEFAULT_DELAY_MS, host = null) => {
    const target = host ?? $root(),
      [start] = INST_MAP.get(target) ?? barNew(target)
    return start(delay_ms)
  },
  barRun = async (fn, delay_ms = DEFAULT_DELAY_MS, host = null) => {
    const done = barStart(delay_ms, host)
    try {
      return await fn()
    } finally {
      done()
    }
  },
  barDone = (host = null) => {
    const inst = INST_MAP.get(host ?? $root())
    if (inst) inst[1]()
  }

export default barStart

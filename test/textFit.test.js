import { afterEach, expect, test } from 'bun:test'
import { setImmediate as tick } from 'node:timers/promises'
import textFit from '../ui/textFit/_.js'
import fit, { tokensOf } from '../ui/textFit/fit.js'
import { makeDomShim } from './helper/dom.js'

const orig_doc = globalThis.document,
  orig_cs = globalThis.getComputedStyle

afterEach(() => {
  globalThis.document = orig_doc
  globalThis.getComputedStyle = orig_cs
})

const approxMeasure = (str, size) => {
    let w = 0
    for (const ch of str) {
      const c = ch.codePointAt(0)
      if (c === 32) w += 28
      else if (c >= 0x3000 && c <= 0x9fff) w += 100
      else if (c >= 0x064b && c <= 0x065f) w += 0
      else if ('iljtfrI.,:;!|'.includes(ch)) w += 32
      else if ('wmWM'.includes(ch)) w += 82
      else if (c >= 65 && c <= 90) w += 68
      else w += 54
    }
    return (w * size) / 100
  },
  greedyLines = (text, width, size, lang) => {
    const tok_li = tokensOf(text, lang),
      sep = text.includes(' ') ? ' ' : ''
    let lines = 1,
      cur = ''
    for (const tok of tok_li) {
      const next = cur ? cur + sep + tok : tok
      if (cur && approxMeasure(next, size) > width) {
        ++lines
        cur = tok
      } else cur = next
    }
    return lines
  }

test('fit chooses balanced sizes within line budgets across scripts', () => {
  const cases = [
    ['zh', '万物本于一，行于一，归于一', 312],
    ['ja', '万物は一に本づき、一に行ひ、一に帰す', 396],
    [
      'en',
      'All things originate from the One, move through the One, and return to the One.',
      396
    ],
    [
      'en',
      'All things originate from the One, move through the One, and return to the One.',
      342
    ],
    ['en', 'A New Development Paradigm Built for AI', 396],
    [
      'de',
      'Alles gründet im Einen, wirkt aus dem Einen, kehrt zum Einen zurück',
      396
    ],
    [
      'ar',
      'كُلُّ شَيْءٍ أَصْلُهُ مِنَ الْوَاحِدِ، مَسَارُهُ فِي الْوَاحِدِ، عَوْدَتُهُ إِلَى الْوَاحِدِ',
      396
    ],
    [
      'ga',
      'Tagann gach rud as an aon amháin, rithíonn gach rud san aon amháin, filleann gach rud ar an aon amháin',
      396
    ]
  ]
  for (const [lang, text, width] of cases) {
    const [size, lines, min_fill] = fit(
      text,
      width,
      approxMeasure,
      16,
      26,
      4,
      lang
    )
    expect(size).toBeGreaterThanOrEqual(16)
    expect(size).toBeLessThanOrEqual(26)
    expect(min_fill).toBeGreaterThan(0.8)
    expect(greedyLines(text, width, size, lang)).toBeLessThanOrEqual(lines)
  }
  expect(fit('', 396, approxMeasure, 16, 26)).toEqual([26, 0, 0])
  expect(fit('Hello world', 0, approxMeasure, 16, 26)).toEqual([26, 0, 0])
})

test('textFit updates CSS variable, refits on resize/fonts, and clears on stop', async () => {
  const dom = makeDomShim(),
    fonts_ready = Promise.withResolvers(),
    props = new Map(),
    resizers = []
  let disconnected = false,
    font_scale = 1
  const orig_create = dom.createElement.bind(dom)
  dom.createElement = (tag) => {
    if (tag === 'canvas')
      return {
        getContext: () => ({
          font: '',
          measureText: (s) => {
            const m = /([\d.]+)px/.exec(this?.font ?? '')
            return { width: approxMeasure(s, (m ? +m[1] : 100) * font_scale) }
          }
        })
      }
    return orig_create(tag)
  }
  // Bind measureText against the context object's own font property.
  const ctx = {
    font: '',
    measureText(s) {
      const m = /([\d.]+)px/.exec(this.font)
      return { width: approxMeasure(s, (m ? +m[1] : 100) * font_scale) }
    }
  }
  dom.createElement = (tag) =>
    tag === 'canvas' ? { getContext: () => ctx } : orig_create(tag)
  dom.fonts = { ready: fonts_ready.promise }
  dom.documentElement = { lang: 'en' }
  dom.defaultView = {
    ResizeObserver: class {
      constructor(cb) {
        resizers.push(cb)
      }
      observe() {}
      disconnect() {
        disconnected = true
      }
    }
  }
  globalThis.document = dom
  globalThis.getComputedStyle = () => ({
    fontStyle: 'normal',
    fontWeight: '600',
    fontFamily: 'sans-serif',
    letterSpacing: '0px'
  })

  const el = {
    clientWidth: 396,
    textContent:
      'All things originate from the One, move through the One, and return to the One.',
    closest: () => ({ lang: 'en' }),
    style: {
      fontSize: '',
      setProperty: (k, v) => props.set(k, v),
      removeProperty: (k) => props.delete(k)
    }
  }

  const [sync, stop] = textFit(el, 16, 26, '--hero-size')
  const first = parseFloat(props.get('--hero-size'))
  expect(first).toBeGreaterThanOrEqual(16)
  expect(first).toBeLessThanOrEqual(26)

  // Shrink container width -> ResizeObserver triggers refit.
  el.clientWidth = 300
  for (const cb of resizers) cb()
  const narrow = parseFloat(props.get('--hero-size'))
  expect(narrow).toBeLessThan(first)

  // Update text -> manual sync() recomputes.
  el.textContent = 'Short line'
  sync()
  expect(parseFloat(props.get('--hero-size'))).toBe(26)

  // Font ready after stop() must not mutate removed property.
  stop()
  expect(disconnected).toBe(true)
  expect(props.has('--hero-size')).toBe(false)
  font_scale = 1.2
  fonts_ready.resolve()
  await tick()
  expect(props.has('--hero-size')).toBe(false)
})

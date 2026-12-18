import { CLICK_COUNT, puzzleNew } from './captcha_verify.js'

const seedEq = (expected, actual) => {
    if (!actual || actual.constructor !== Uint8Array || actual.length !== expected.length) {
      return false
    }
    for (let i = 0; i < expected.length; ++i) {
      if (actual[i] !== expected[i]) return false
    }
    return true
  },
  flatClicks = (click_li) => {
    if (!click_li || click_li.constructor !== Array || click_li.length !== CLICK_COUNT) {
      return
    }
    const xy_li = []
    for (let i = 0; i < CLICK_COUNT; ++i) {
      const point = click_li[i]
      if (!point || point.constructor !== Array || point.length !== 2) return
      xy_li.push(point[0], point[1])
    }
    return xy_li
  }

// One active puzzle per view. Refresh and retry release the previous Wasm allocation.
export default () => {
  let active_seed,
    active_verify,
    active_free,
    expires = 0
  return (answer) => {
    const xy_li =
        answer &&
        answer.constructor === Array &&
        active_verify &&
        Date.now() < expires &&
        seedEq(active_seed, answer[0]) &&
        flatClicks(answer[1]),
      passed = Boolean(xy_li && active_verify(xy_li))
    if (active_free) {
      active_free()
      active_seed = active_verify = active_free = void 0
    }
    if (passed) return null
    const [seed, kind, ttl_ms, width, height, raw_tip_li, webp, verify, free] =
      puzzleNew()
    active_seed = seed
    active_verify = verify
    active_free = free
    expires = Date.now() + ttl_ms
    const tip_li = raw_tip_li.map(
        (svg) => new Blob([svg], { type: 'image/svg+xml' })
      ),
      image = new Blob([webp], { type: 'image/webp' })
    return [seed, [[kind, tip_li, image]], width, height]
  }
}

import { ERR_EMPTY, KIND_ICON, KIND_TRACE } from './const.js'

const clamp = (val, lo, hi) => (val < lo ? lo : val > hi ? hi : val)

// UI class names, state codes, and pure coordinate/title helpers
export const C_ROOT = 'Captcha Lg',
  C_HEAD = 'CapHead',
  C_BAR = 'CapBar',
  C_VISUAL = 'CapVisual',
  C_TITLE = 'CapTitle',
  C_REF = 'CapRef',
  C_STAGE = 'CapStage',
  C_IMG = 'CapImg',
  C_MASK = 'CapMask',
  C_MASK_ICO = 'CapMaskIco',
  C_SKEL = 'CapSkel',
  C_RETRY = 'CapRetry',
  C_TIP_BOX = 'CapTipBox',
  C_TIP_NUM = 'CapTipNum',
  C_TIP_ICO = 'CapTipIco',
  C_PAIR = 'CapPair',
  C_ARR = 'CapArr',
  C_SEQ = 'CapSeq',
  C_END = 'CapEnd',
  C_BD = 'CapBd',
  C_MODAL = 'CapBox',
  ST_LOAD = 0,
  ST_READY = 1,
  ST_VERIFY = 2,
  ST_OK = 3,
  ST_FAIL = 4,
  ST_NET = 5,
  RETRY_SEC = 3,
  ST_CLS_LI = ['wait', 'ready', 'wait', 'suc', 'fail', 'fail'],
  CLS_LI = ['wait', 'ready', 'suc', 'fail'],
  argAssert = (create_url, verify_url, browser_id, binFetch) => {
    if (!create_url || !verify_url) throw [ERR_EMPTY, 0]
    if (
      !browser_id ||
      (typeof browser_id !== 'string' && !(browser_id instanceof Uint8Array)) ||
      !browser_id.length
    ) {
      throw [ERR_EMPTY, 1]
    }
    if (typeof binFetch !== 'function') throw [ERR_EMPTY, 2]
  },
  urlRevoke = (url) => {
    if (url) URL.revokeObjectURL(url)
  },
  coordByTap = (evt, rect, width, height) => {
    const { clientX, clientY, offsetX, offsetY } = evt
    let coord_x = 0,
      coord_y = 0
    if (
      rect &&
      rect.width > 0 &&
      rect.height > 0 &&
      typeof clientX === 'number'
    ) {
      const { left, top, width: rect_w, height: rect_h } = rect
      coord_x = Math.round(((clientX - left) * width) / rect_w)
      coord_y = Math.round(((clientY - top) * height) / rect_h)
    } else {
      coord_x = Math.round(offsetX ?? 0)
      coord_y = Math.round(offsetY ?? 0)
    }
    return [clamp(coord_x, 0, width), clamp(coord_y, 0, height)]
  },
  titleText = (state, round, tr) => {
    const { loading, verifying, ok, fail, load_fail, tip_icon, tip_trace } = tr
    if (state === ST_NET) return load_fail
    if (state === ST_VERIFY) return verifying + '...'
    if (state === ST_OK) return ok
    if (state === ST_FAIL) return fail
    if (state === ST_READY && round) {
      const [kind, , arg_li] = round
      if (kind === KIND_ICON) return tip_icon
      if (kind === KIND_TRACE) return tip_trace(arg_li.join(' → '))
    }
    return loading + '...'
  }

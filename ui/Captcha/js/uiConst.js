import { $point } from '../../dom/_.js'

const clamp = (val, lo, hi) => (val < lo ? lo : val > hi ? hi : val)

// UI class names, state codes, and coordinate helpers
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
  C_BD = 'CapBd',
  C_MODAL = 'CapBox',
  ST_LOAD = 0,
  ST_READY = 1,
  ST_VERIFY = 2,
  ST_OK = 3,
  ST_FAIL = 4,
  ST_NET = 5,
  RETRY_SEC = 3,
  urlRevoke = (url) => {
    if (url) URL.revokeObjectURL(url)
  },
  coordByTap = (stage, event, width, height) => {
    const [x, y] = $point(stage, event, width, height)
    return [
      clamp(Math.round(x), 0, width - 1),
      clamp(Math.round(y), 0, height - 1)
    ]
  }

import { wordTheme } from '../../wgpu/draft/letter.js'

// Single source of truth for WebC 3D drafting colours and line weights.
export const INK = [0.84, 0.09, 0.14], // #d61724
  PAPER = [1, 0.96, 0.965], // #fff5f6
  RIM = [1, 0.48, 0.42],
  SPACER_TINT = [0.92, 0.13, 0.2],
  SPACER_RIM = [1, 0.82, 0.8],
  RED_DARK = [0.36, 0, 0.06],
  RED_LIGHT = [0.97, 0.055, 0.085],
  RED_SHEEN = [0.06, 0.18, 0.1],
  GLINT_TINT = [1, 0.86, 0.84],
  // Unified drafting stroke weights (half-widths in model space; ratios for text).
  LINE_OUTER = 0.26,
  LINE_INNER = 0.18,
  LINE_GUIDE = 0.18,
  LINE_WALL = 0.09,
  LINE_RIB = 0.14,
  HATCH_PITCH = 2.6,
  HATCH_WEIGHT = 0.105,
  WORD_THEME = /*#__PURE__*/ wordTheme(
    INK,
    PAPER,
    RIM,
    SPACER_TINT,
    0.012,
    0.021
  )

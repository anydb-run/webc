// Dynamic rows match the beginning of Pose in shader.wgsl.js.
export const YAW = 0,
  PITCH = 1,
  DEPTH = 2,
  SWEEP = 3,
  ENERGY = 4,
  FRAME = 5,
  DENSITY = 6,
  DIRECTION = 7,
  FORM = 8,
  FILL = 9,
  PULL = 10,
  LAYER = 11,
  FOCUS = 12,
  STRENGTH = 13,
  HATCH = 14,
  // Slot 15 reserved padding to keep GAP aligned to vec4f boundary in Pose.
  GAP = 16,
  SPACER = 17,
  DUST = 18,
  CLOCK = 19,
  SHAPE = 20,
  PALETTE = 24,
  DEFAULT_WORD_STROKE = 0.0115

const INK = PALETTE + 16,
  PAPER = PALETTE + 20,
  CREST = PALETTE + 24,
  INSERT = PALETTE + 28,
  DEFAULT_TEXT_STROKE = 0.022

export const wordTheme = (
    ink,
    paper,
    crest,
    spacer,
    word_stroke = DEFAULT_WORD_STROKE,
    text_stroke = DEFAULT_TEXT_STROKE
  ) => ({
    ink,
    paper,
    crest,
    spacer,
    word_stroke,
    text_stroke
  }),
  paramsMake = () => {
    const params = new Float32Array(PALETTE + 32)
    params[FORM] = params[FILL] = 1
    return params
  },
  // Populate wordmark palette plus optional brand drafting ink, paper, crest, insert and stroke ratios.
  themeApply = (params, palette, theme) => {
    params.set(palette, PALETTE)
    const ink = theme?.ink ?? [palette[4], palette[5], palette[6]],
      paper = theme?.paper ?? [
        1 + (palette[0] - 1) * 0.08,
        1 + (palette[1] - 1) * 0.08,
        1 + (palette[2] - 1) * 0.08
      ],
      crest = theme?.crest ?? [palette[0], palette[1], palette[2]],
      spacer = theme?.spacer ?? [
        palette[0] + (palette[4] - palette[0]) * 0.54,
        palette[1] + (palette[5] - palette[1]) * 0.54,
        palette[2] + (palette[6] - palette[2]) * 0.54
      ]
    params.set(ink, INK)
    params[INK + 3] = theme?.word_stroke ?? DEFAULT_WORD_STROKE
    params.set(paper, PAPER)
    params[PAPER + 3] = theme?.text_stroke ?? DEFAULT_TEXT_STROKE
    params.set(crest, CREST)
    params[CREST + 3] = 1
    params.set(spacer, INSERT)
    params[INSERT + 3] = 1
  }

// Fractions of a drawing pass. The same offsets drive both sides of the mesh.
export const WAVE_MARGIN = 0.32,
  WAVE_SPAN = +(1 + 2 * WAVE_MARGIN).toFixed(4),
  WAVE_RADIUS = 0.29,
  FOCUS_RADIUS = 0.34,
  HOVER_LIFT = 0.155,
  DECK_LIFT = 0.19,
  DECK_HOVER = 0.06,
  STAGGER = 0.16

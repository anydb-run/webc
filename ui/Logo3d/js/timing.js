import { DRAFT_DURATION } from '../../wgpu/draft/_.js'

// Seconds from launch, except REST which is measured from the strike.
// Wireframe, separation and extrusion finish before slow staggered injection.
export const DRAFT = DRAFT_DURATION,
  DRAFT_OUTLINE = 0.28,
  DRAFT_HATCH_START = 0.18,
  DRAFT_HATCH_END = 0.38,
  DRAFT_SPACER_OPEN = 0.3,
  DRAFT_EXTRUDE_START = 0.32,
  DRAFT_EXTRUDE_END = 0.52,
  DRAFT_SPACER_START = 0.54,
  DRAFT_SPACER_END = 0.84,
  DRAFT_FILL_START = 0.64,
  DRAFT_FILL_END = 0.96,
  DRAFT_SPACER_CLOSE = 0.9,
  ALIGN = 0.12,
  IMPACT = 0.68,
  LAND = 0.88,
  TURN = 0.26,
  FLIGHT_END = 2.05,
  END = DRAFT + FLIGHT_END,
  RUN = LAND - ALIGN,
  REST = LAND + TURN - IMPACT,
  // Drafting and filling finish together at DRAFT before the blade enters.
  TITLE_DRAW = Math.fround(DRAFT)

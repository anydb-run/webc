import { obliqueOffset, SPACER_RATIO } from '../../wgpu/draft/_.js'

// Oblique projection in units of letter height, sharing the mark's tilt angle
// and spacer-to-solid height ratio.
const DEPTH = 0.128,
  [OBLIQUE_X, OBLIQUE_Y] = obliqueOffset(DEPTH)

export const DX = OBLIQUE_X,
  DY = OBLIQUE_Y,
  INSERT_DX = +(DX * SPACER_RATIO).toFixed(4),
  INSERT_DY = +(DY * SPACER_RATIO).toFixed(4),
  SQUASH = 0.1,
  // Extra clearance above the caption's plane, in letter heights.
  CLEARANCE = 0.285,
  PAPER_DROP = 0.135,
  INSERT_LIFT = 0.195,
  INSERT_DEPTH = INSERT_DY,
  PROJECT = /* wgsl */ `
fn scaffold(uv: vec2f, rear: bool) -> vec4f {
  let rise = pose.surface.y;
  let z = select(-0.5, 0.5, rear) * rise;
  let x = uv.x - 0.5 - ${DX} * z * pose.surface.w / pose.shape.x;
  let y = (uv.y - 0.5 + ${DY} * z) * (1. - ${SQUASH} * rise);
  return vec4f(vec2f(x, y) * pose.shape.zw, 0.5 + 0.2 * z, 1.);
}`

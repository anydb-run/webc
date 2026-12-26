import {
  WAVE_MARGIN,
  WAVE_SPAN,
  STAGGER,
  FOCUS_RADIUS,
  HOVER_LIFT,
  DECK_LIFT,
  DECK_HOVER
} from './letter.js'
import {
  CONTACT_SHADOW,
  HATCH,
  LIQUID_FILL,
  MENISCUS,
  PEN,
  SEAM_FADE,
  SPACER
} from './_.js'
import { BAND } from './wgsl.js'

export default /* wgsl */ `
struct Pose {
  motion: vec4f,
  surface: vec4f,
  action: vec4f,
  pointer: vec4f,
  stack: vec4f,
  shape: vec4f,
  top: vec4f,
  mid: vec4f,
  base: vec4f,
  edge: vec4f,
  ink: vec4f,
  paper: vec4f,
  crest: vec4f,
  insert: vec4f,
}

@group(0) @binding(0) var<uniform> pose: Pose;
${BAND}
${PEN}
${MENISCUS}
${HATCH}
${SPACER}
${LIQUID_FILL}
${SEAM_FADE}
${CONTACT_SHADOW}
fn insertColor(t: f32, wall: f32) -> vec4f {
  return vec4f(spacerColor(pose.insert.rgb, clamp(t, 0., 1.), wall), 1.);
}

fn paperTint() -> vec3f {
  return pose.paper.rgb;
}

// Each diagonal draws one stroke at a time along its tangent with alternating
// zig-zag direction, mirroring a draftsman's pen. Returns (stroke, vellum).
fn section(p: vec2f, span_x: f32, pitch: f32, width: f32, progress: f32) -> vec2f {
  let n = hatchNormal(false);
  let row = dot(p, n) / pitch;
  let stroke = hatchLine(row, fwidth(row), width);
  if (progress >= 1.) { return vec2f(stroke, 1.); }
  if (progress <= 0.) { return vec2f(0.); }
  let idx = floor(row);
  let max_row = max(1., (span_x * n.x + n.y) / pitch);
  let span_t = 0.09;
  let start = clamp((idx + 0.5) / max_row, 0., 1.) * (1. - span_t);
  let local_t = clamp((progress - start) / span_t, 0., 1.);
  let odd = abs(fract(idx * 0.5)) > 0.25;
  let along = select(1. - p.y, p.y, odd);
  let tip = smoothstep(-0.04, 0.04, local_t * 1.08 - along);
  let reveal = smoothstep(0., 0.06, local_t) * tip;
  return vec2f(stroke * tip, reveal);
}

fn paperTracking() -> f32 {
  return 1. - smoothstep(0., 0.5, pose.action.w);
}

fn upperGap() -> f32 {
  return clamp(2. * pose.action.w - pose.stack.x, 0., 1.);
}

fn paperInk() -> f32 {
  let open = seamFade(pose.action.w, 0.12);
  return mix(0.82 * (1. - pose.action.y), 0.44, open);
}

fn distanceFromMark(x: f32) -> f32 {
  return 0.5 + pose.surface.w * (x - 0.5);
}

fn phase() -> f32 {
  return ${WAVE_SPAN} * pose.motion.w - ${WAVE_MARGIN};
}

fn proximity(x: f32) -> f32 {
  return pose.pointer.y * band(x - pose.pointer.x, ${FOCUS_RADIUS});
}

fn elevation(focus: f32) -> f32 {
  let layer = pose.action.w;
  return ${DECK_LIFT} * layer + mix(${HOVER_LIFT}, ${DECK_HOVER}, layer) * focus;
}

fn injection(d: f32, flow: f32) -> f32 {
  return clamp((flow - d * ${STAGGER}) / (1. - ${STAGGER}), 0., 1.);
}

fn enamel(y: f32) -> vec4f {
  return mix(mix(pose.top, pose.mid, min(1., y / 0.55)), pose.base, max(0., (y - 0.55) / 0.45));
}
`

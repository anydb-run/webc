import { progress, ramp } from '../../ease/_.js'

const OBLIQUE_ANGLE = 0.16

// Keep CPU-projected wireframes and GPU walls on the same extrusion curve.
export const DRAFT_DURATION = 2.95,
  // Spacer-to-solid height ratio mirrored from the 3D mark (1.4 : 3.2 = 0.44).
  SPACER_RATIO = 0.44,
  // Shared projection angles anchored to the right-side 3D mark assembly.
  ASSEMBLY_TILT = 0.72,
  ASSEMBLY_YAW = OBLIQUE_ANGLE,
  obliqueOffset = (depth, angle = OBLIQUE_ANGLE) => [
    +(depth * Math.sin(angle)).toFixed(4),
    +(depth * Math.cos(angle)).toFixed(4)
  ],
  vec3 = (rgb) => 'vec3f(' + rgb.join(',') + ')',
  rgbCss = ([r, g, b]) =>
    'rgb(' +
    Math.round(r * 255) +
    ' ' +
    Math.round(g * 255) +
    ' ' +
    Math.round(b * 255) +
    ')',
  EXTRUDE_START = 0.12,
  EXTRUDE_END = 0.93,
  // Staggered blueprint-to-solid tracks: [outline, hatch, extrude, fill].
  draftTrack = (
    t,
    outline_end = 0.42,
    hatch_start = 0.28,
    hatch_end = 0.62,
    extrude_start = 0.5,
    extrude_end = 0.82,
    fill_start = 0.68,
    fill_end = 1
  ) => [
    ramp(t, 0, outline_end),
    progress(t, hatch_start, hatch_end),
    ramp(t, extrude_start, extrude_end),
    progress(t, fill_start, fill_end)
  ],
  PEN = /* wgsl */ `
fn pen(d: f32, width: f32, aa: f32) -> f32 {
  return (1. - smoothstep(width - aa, width + aa, abs(d))) * min(1., 1.8 * width / aa);
}`,
  EXTRUSION = /* wgsl */ `
fn extrusion(stage: f32) -> f32 {
  return smoothstep(${EXTRUDE_START}, ${EXTRUDE_END}, stage);
}`,
  MENISCUS = /* wgsl */ `
fn meniscus(p: vec2f, flow: f32) -> f32 {
  let phase = flow * 8. - p.y * 0.48 + p.x * 0.26;
  return sin(phase) + 0.52 * sin(1.7 * phase + p.y * 0.9);
}`,
  // An orthogonal ruling in the material plane. Keep the stroke subpixel-safe
  // when a letter or a blade tilts away from the viewer.
  HATCH = /* wgsl */ `
fn hatchNormal(reverse: bool) -> vec2f {
  return vec2f(select(0.56, -0.56, reverse), 0.83);
}

fn hatchLine(row: f32, pixel: f32, weight: f32) -> f32 {
  let aa = clamp(pixel, 0.001, 0.5) * 0.5;
  return 1. - smoothstep(weight - aa, weight + aa, abs(fract(row) - 0.5));
}`,
  // Thin ceramic insert. Tint the face and the milled edge with the brand colour.
  SPACER = /* wgsl */ `
fn spacerColor(tint: vec3f, t: f32, wall: f32) -> vec3f {
  let weight = mix(0.1 + 0.42 * t, 0.79, wall);
  return mix(vec3f(1.), tint, weight);
}`,
  // Unified anti-aliased liquid meniscus fill with bright crest rim (requires PEN).
  LIQUID_FILL = /* wgsl */ `
fn liquidFill(
  solid: vec3f,
  rim_col: vec3f,
  under: vec3f,
  under_a: f32,
  dist: f32,
  flow: f32,
  aa: f32
) -> vec4f {
  if (flow >= 1.) { return vec4f(solid, 1.); }
  let wet = select(smoothstep(-aa, aa, dist), 0., flow <= 0.);
  let rim = pen(dist - aa * 1.4, aa * 2.2, aa) * (1. - smoothstep(0.85, 1., flow)) * step(0.001, flow);
  let alpha = max(wet, under_a);
  if (alpha < 0.002) { discard; }
  return vec4f(mix(under, mix(solid, rim_col, 0.78 * rim), wet), 1.) * alpha;
}`,
  // Shared analytic segment drawn from a to b by progress t (requires PEN).
  SEGMENT = /* wgsl */ `
fn segment(p: vec2f, a: vec2f, b: vec2f, t: f32, w: f32, aa: f32) -> f32 {
  let v = b - a;
  let u = clamp(dot(p - a, v) / dot(v, v), 0., t);
  return pen(length(p - a - u * v), w, aa) * smoothstep(0., 0.045, t);
}`,
  // Symmetric crosshair axes expanding from the origin (requires SEGMENT).
  AXES = /* wgsl */ `
fn axesDraft(
  p: vec2f,
  reach_x: f32,
  reach_y: f32,
  tx: f32,
  ty: f32,
  w: f32,
  dash_period: f32,
  aa: f32
) -> f32 {
  let q = abs(p);
  let hx = segment(q, vec2f(0.), vec2f(reach_x, 0.), tx, w, aa);
  let hy = segment(q, vec2f(0.), vec2f(0., reach_y), ty, w, aa);
  let dash = select(1., step(0.38, fract((q.x + q.y) / dash_period + 0.5)), dash_period > 0.);
  return max(hx, hy) * dash;
}`,
  // Line-by-line radiating circular grid with alternating horizontal/vertical
  // strokes and zig-zag direction (requires PEN).
  GRID = /* wgsl */ `
fn gridLine(
  along: f32,
  across: f32,
  step_sz: f32,
  extent: f32,
  progress: f32,
  w: f32,
  phase: f32,
  aa: f32
) -> f32 {
  if (progress <= 0.) { return 0.; }
  let idx = round(across / step_sz);
  let dist = abs(across - idx * step_sz);
  if (dist > w + aa * 2. || abs(across) > extent) { return 0.; }
  let ring = abs(idx) * step_sz / max(extent, 0.001);
  let span_t = 0.16;
  let start = clamp(ring * 0.84 + phase, 0., 1. - span_t);
  let t = clamp((progress - start) / span_t, 0., 1.);
  if (t <= 0.) { return 0.; }
  let half_len = sqrt(max(0., extent * extent - across * across));
  let rev = abs(fract(idx * 0.5)) > 0.25;
  let u = (select(along, -along, rev) + half_len) / max(2. * half_len, 0.001);
  let tip = smoothstep(-0.04, 0.04, t * 1.06 - u);
  return pen(dist, w, aa) * tip;
}

fn gridDraft(p: vec2f, step_sz: f32, extent: f32, progress: f32, w: f32, aa: f32) -> f32 {
  let h = gridLine(p.x, p.y, step_sz, extent, progress, w, 0., aa);
  let v = gridLine(p.y, p.x, step_sz, extent, progress, w, 0.06, aa);
  return max(h, v);
}`,
  // Narrow contact edge fade so underlying layers remain solid until covered.
  SEAM_FADE = /* wgsl */ `
fn seamFade(gap: f32, edge: f32) -> f32 {
  return smoothstep(0., edge, gap);
}`,
  // Darken a lower layer as the upper layer closes in to cast contact shadow.
  CONTACT_SHADOW = /* wgsl */ `
fn contactShadow(gap: f32, strength: f32) -> f32 {
  return mix(1. - strength, 1., smoothstep(0., 0.38, gap));
}`

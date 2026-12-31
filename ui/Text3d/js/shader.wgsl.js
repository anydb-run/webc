import letter from '../../wgpu/draft/enamel.js'
import { obliqueOffset, SPACER_RATIO } from '../../wgpu/draft/_.js'
import { WAVE_RADIUS } from '../../wgpu/draft/letter.js'
import { STEP } from './distance.js'

const [OBLIQUE_X, OBLIQUE_Y] = obliqueOffset(0.109),
  SOLID_DX = -OBLIQUE_X,
  SOLID_DY = OBLIQUE_Y,
  SPACER_DX = +(SOLID_DX * SPACER_RATIO).toFixed(4),
  SPACER_DY = +(SOLID_DY * SPACER_RATIO).toFixed(4)

export default /* wgsl */ `
${letter}
@group(0) @binding(1) var glyph: texture_2d<f32>;
@group(0) @binding(2) var linearSampler: sampler;

@vertex fn flatVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(vec2f(f32(i & 1u), f32(i >> 1u)) * 2. - 1., 0., 1.);
}

fn sampleGlyph(uv: vec2f) -> vec3f {
  let rg = textureSampleLevel(glyph, linearSampler, uv, 0.).rag;
  return vec3f((rg.x * 255. - 128.) / ${STEP}., rg.yz);
}

fn liquidLevel(y: f32, x: f32, flow: f32) -> f32 {
  return 1.18 - 1.36 * flow + 0.027 * meniscus(vec2f(x, y) * 28., flow);
}

fn coverage(y: f32, level: f32, flow: f32) -> f32 {
  return select(smoothstep(-0.025, 0.025, y - level), flow, flow == 0. || flow == 1.);
}

// The insert reuses the same shaped line, including counters and combining marks.
fn spacerLayer(p: vec2f, size: vec2f, em: f32, row: f32, d: f32) -> vec4f {
  let gap = pose.stack.x;
  if (gap == 0.) { return vec4f(0.); }
  let origin = p + vec2f(0., min(pose.shape.z, em * 0.042 * gap));
  let y = (origin.y - (row + 0.5) * pose.shape.y) / em + 0.5;
  let front = sampleGlyph(origin / size);
  let back = sampleGlyph((origin - vec2f(${SPACER_DX} * pose.surface.w, ${SPACER_DY}) * em * gap) / size);
  let flow = injection(d, pose.stack.y);
  let level = liquidLevel(y, p.x / em, flow);
  let wet = coverage(y, level, flow);
  let f_line = 1. - smoothstep(0., 1.15, abs(front.x));
  let b_line = 1. - smoothstep(0., 1.25, abs(back.x));
  let line = max(f_line, b_line * 0.52);
  let wall = max(front.y, back.y);
  let rim = band(y - level, 0.042) * (1. - smoothstep(0.85, 1., flow));
  let ceramic = mix(insertColor(y, 1. - front.y / max(wall, 0.001)).rgb * contactShadow(upperGap(), 0.32), mix(vec3f(1.), pose.insert.rgb, 0.22), 0.72 * rim);
  return mix(vec4f(pose.ink.rgb, 1.) * (0.5 * line), vec4f(ceramic, 1.) * (0.88 * wall), wet) * seamFade(gap, 0.08);
}

@fragment fn flatFragment(@builtin(position) p: vec4f) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(glyph));
  let uv = p.xy / size;
  let em = pose.shape.x;
  let row = floor(p.y / pose.shape.y);
  let d = distanceFromMark(uv.x);
  let beat = pose.surface.x * band(d - phase(), ${WAVE_RADIUS});
  let focus = proximity(uv.x);
  let flow = injection(d, pose.action.y);
  let rise = pose.surface.y * (1. - smoothstep(0.52, 1., flow));
  let lift = min(0.25, elevation(focus) + 0.035 * beat + 0.076 * flow * (1. - flow));
  // Match the taller solid-to-spacer extrusion ratio (1 : 0.44) of the 3D mark.
  let z = mix(vec2f(${SOLID_DX} * pose.surface.w, ${SOLID_DY}), vec2f(0., 0.034), flow);
  let depth = z * em * (rise + flow * (1. - rise) + 0.35 * focus);
  let shift = 0.5 * depth * rise;
  let pos = p.xy + vec2f(shift.x, min(pose.shape.z, shift.y + em * lift));
  let y = (pos.y - (row + 0.5) * pose.shape.y) / em + 0.5;
  let front = sampleGlyph(pos / size);
  let back = sampleGlyph((pos - depth) / size);
  let width = max(0.73, pose.paper.w * em) + 0.33 * beat + 0.28 * focus;
  let contour = 1. - smoothstep(width - 0.55, width + 0.55, abs(front.x));
  let rear = 1. - smoothstep(0., 1.25, abs(back.x));
  let show = smoothstep(vec2f(0.), vec2f(0.023), vec2f(pose.action.x) - vec2f(front.z, back.z));
  let drafting = pose.action.y < 1. || pose.action.w > 0. || pose.action.x < 1. || pose.pointer.z > 0.;
  // Upper solid skeleton stays hollow and hatch-free; only the base plan hatches.
  let ink = max(contour * show.x, rear * rise * 0.42 * show.y);
  let level = liquidLevel(y, p.x / em, flow);
  let wet = coverage(y, level, flow);
  let wall = max(front.y * show.x, back.y * show.y);
  let alpha = mix(ink, wall, wet);
  let face = enamel(clamp(y, 0., 1.));
  let facet = band(d + 0.045 * (y - 0.5) * pose.surface.w - phase(), 0.13) * pose.surface.x;
  let glaze = mix(face, pose.crest, max(0.42 * facet + 0.3 * focus, band(y - level, 0.042)));
  let tint = mix(glaze, pose.edge, 0.19 * pose.surface.z + 0.13 * pose.action.z);
  let wire_col = mix(pose.ink.rgb, pose.edge.rgb, 0.22 * contour);
  let solid = mix(pose.edge.rgb, tint.rgb, front.y * show.x / max(wall, 0.001));
  let surface = vec4f(mix(wire_col, solid, wet), 1.) * alpha;
  if (!drafting || (pose.action.w == 0. && (pose.pointer.z == 0. || pose.action.y == 1.))) { return surface; }
  let hover = min(pose.shape.z, em * (lift - elevation(0.))) * paperTracking();
  let origin = p.xy + vec2f(0., hover - min(pose.shape.w, 0.095 * em * pose.stack.x));
  let paper = sampleGlyph(origin / size);
  let line = 1. - smoothstep(0.1, 1.15, abs(paper.x));
  let py = (origin.y - (row + 0.5) * pose.shape.y) / em + 0.5;
  let ruling = section(vec2f(p.x / em, clamp(py, 0., 1.)), size.x / em, 0.22, 0.085, pose.pointer.z).x;
  let plan = max(line * 0.28 * seamFade(pose.action.w, 0.12), paper.y * ruling * paperInk() * 0.52);
  let insert = spacerLayer(p.xy, size, em, row, d);
  let lower = insert + vec4f(pose.ink.rgb * contactShadow(pose.stack.x, 0.35), 1.) * (plan * (1. - insert.a));
  return surface + lower * (1. - alpha);
}
`

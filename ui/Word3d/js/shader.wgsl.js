import { SOLID } from './timing.js'
import { WAVE_RADIUS } from '../../wgpu/draft/letter.js'
import letter from '../../wgpu/draft/enamel.js'
import {
  PROJECT,
  DX,
  INSERT_DX,
  CLEARANCE,
  INSERT_LIFT,
  INSERT_DEPTH,
  PAPER_DROP
} from './projection.js'
import { ROTATE } from '../../wgpu/draft/wgsl.js'
import dust from './dust.js'
import { UNIT } from './mesh.js'

export default /* wgsl */ `
struct Vertex {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
  @location(1) @interpolate(flat) wall: f32,
  @location(2) @interpolate(flat) effect: vec4f,
}

${letter}
${ROTATE}
${PROJECT}
${dust}

@vertex fn vertex(@location(0) data: vec4i, @builtin(instance_index) part: u32, @builtin(vertex_index) id: u32) -> Vertex {
  if (part >= 3u) { return dustVertex(part, id); }
  let uv = vec2f(data.xy) / ${UNIT}.;
  let pivot = f32(data.w) / ${UNIT}.;
  let focus = proximity(pivot);
  if (part == 0u) {
    let hover = (elevation(focus) - elevation(0.)) * paperTracking();
    let paper = uv - vec2f(0.5, 0.5 + hover - ${PAPER_DROP} * pose.stack.x);
    return Vertex(vec4f(paper * pose.shape.zw, 0.98, 1.), uv, -1., vec4f(0.));
  }
  let d = distanceFromMark(pivot);
  if (part == 1u) {
    let gap = pose.stack.x;
    let z = select(0., 1., data.z < 0);
    let x = uv.x - 0.5 + (${DX} * 0.5 - ${INSERT_DX} * z) * gap * pose.surface.w / pose.shape.x;
    let y = uv.y - 0.5 + gap * (z * ${INSERT_DEPTH} - ${INSERT_LIFT});
    let flow = injection(d, pose.stack.y);
    return Vertex(vec4f(vec2f(x, y) * pose.shape.zw, 0.85 + 0.05 * z, 1.), uv, abs(f32(data.z)), vec4f(flow, 1., 0., 0.));
  }
  let delta = phase() - d;
  let impulse = pose.surface.x * (band(delta, ${WAVE_RADIUS}) - 0.22 * band(delta - 0.23, 0.18));
  let pull = pose.action.z * (1. - d * 0.8);
  let fill = injection(d, pose.action.y);
  let rise = 4. * fill * (1. - fill);
  let yaw = pose.motion.x + (0.21 * impulse + 0.23 * pull) * pose.surface.w + 0.64 * (pivot - pose.pointer.x) * focus;
  let pitch = pose.motion.y - 0.18 * impulse - 0.19 * focus - 0.34 * rise;
  let scale = 1. + pose.motion.z + 1.42 * impulse + 1.16 * focus + 1.85 * rise + pull;
  let depth = select(0., pose.shape.y * scale, data.z < 0);
  let local = vec2f((uv.x - pivot) * pose.shape.x, uv.y - 0.5);
  let xz = rotate(vec2f(local.x, depth), yaw);
  let yz = rotate(vec2f(local.y, xz.y), pitch);
  let x = pivot - 0.5 + (xz.x + 0.48 * yaw * depth - 0.1 * pull * pose.surface.w) / pose.shape.x;
  let y = yz.x + depth - 0.075 * impulse - 0.045 * rise;
  var v: Vertex;
  v.clip = vec4f(vec2f(x, y) * pose.shape.zw, 0.5 + 0.72 * yz.y, 1. + 0.13 * yz.y);
  if (pose.action.y < 1.) {
    v.clip = mix(scaffold(uv, data.z < 0), v.clip, smoothstep(${SOLID}, 1., pose.action.y));
  }
  let offset = vec2f(${DX} * pose.surface.w / pose.shape.x, -${CLEARANCE}) * pose.action.w;
  v.clip = vec4f(v.clip.xy + (offset - vec2f(0., elevation(focus))) * pose.shape.zw * v.clip.w, v.clip.zw);
  v.uv = uv;
  v.wall = abs(f32(data.z));
  v.effect = vec4f(fill, 0., focus, pull);
  return v;
}

@fragment fn fragment(v: Vertex) -> @location(0) vec4f {
  let y = v.uv.y / (1. - pose.shape.y);
  let drafting = pose.action.y < 1. || pose.action.w > 0.;
  var sec = vec2f(0., 1.);
  var aa = 0.012;
  if (drafting) {
    sec = section(vec2f(v.uv.x * pose.shape.x, y), pose.shape.x, 0.058, 0.095, pose.pointer.z);
    aa = max(0.012, fwidth(y) * 1.2);
  }
  if (v.wall < 0.) {
    let ao = contactShadow(pose.stack.x, 0.36);
    return vec4f(pose.ink.rgb * ao, 1.) * (sec.x * paperInk());
  }
  if (v.effect.x < 0.) {
    let alpha = (1. - smoothstep(0.45, 1., dot(v.uv, v.uv))) * v.effect.y;
    return mix(pose.edge, pose.top, v.effect.z) * alpha;
  }
  let flow = v.effect.x;
  let insert = v.effect.y > 0.;
  if (insert) {
    let solid = insertColor(0.34 * v.uv.x + 0.66 * y, min(1., v.wall)).rgb * contactShadow(upperGap(), 0.34);
    let rim = mix(vec3f(1.), pose.insert.rgb, 0.22);
    let wave = meniscus(vec2f(v.uv.x * pose.shape.x, y) * 28., flow);
    let level = 1.04 - 1.08 * flow + 0.025 * wave;
    return liquidFill(solid, rim, vec3f(), 0., y - level, flow, aa) * seamFade(pose.stack.x, 0.08);
  }
  var color: vec4f;
  if (v.wall > 0.) {
    color = mix(pose.edge, pose.base, 0.19 - 0.00092 * v.wall);
  } else {
    let x = distanceFromMark(v.uv.x);
    let cut = x + 0.16 * (y - 0.5) * pose.surface.w - phase();
    let face = enamel(y);
    let facet = band(cut, 0.15) * pose.surface.x;
    color = mix(face, select(pose.top, pose.edge, cut > 0.), facet * 0.77);
    let edge = v.uv.x + (y - 0.5) * 0.23 - pose.pointer.x;
    color = mix(color, select(pose.top, pose.edge, edge > 0.), 0.52 * v.effect.z * band(edge, 0.115));
    color = mix(color, pose.edge, pose.surface.z * (0.31 - 0.21 * x) + 0.24 * v.effect.w);
  }
  if (flow < 1.) {
    let wave = meniscus(vec2f(v.uv.x * pose.shape.x, y) * 28., flow);
    let level = 1.04 - 1.08 * flow + 0.025 * wave;
    // Keep the upper solid layer a hollow skeleton until liquid pours in.
    return liquidFill(color.rgb, pose.crest.rgb, vec3f(), 0., y - level, flow, aa);
  }
  return color;
}
`

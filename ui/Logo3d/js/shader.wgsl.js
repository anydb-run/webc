import { BAND, CLOCK_ARC, ROTATE, TAU } from '../../wgpu/draft/wgsl.js'
import {
  EXTRUSION,
  HATCH,
  LIQUID_FILL,
  MENISCUS,
  PEN,
  SPACER
} from '../../wgpu/draft/_.js'
import material from './material.js'
import { SCALE } from './mesh.js'
import { SPAN } from './pose.js'
import strike from './strike.js'

export const TRAIL_COUNT = 9

export default /* wgsl */ `
struct Pose {
  yaw: f32,
  pitch: f32,
  strike: f32,
  height: f32,
  origin: f32,
  travel: f32,
  tail: f32,
  cut: f32,
  kick: f32,
  tilt: f32,
  zoom: f32,
  idle: f32,
  draft: vec4f,
  spacer: vec4f,
}

struct Vertex {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) local: vec2f,
  @location(2) @interpolate(flat) trail: f32,
  @location(3) cut: f32,
  @location(4) depth: f32,
}

@group(0) @binding(0) var<uniform> pose: Pose;

${TAU}

${CLOCK_ARC}

${ROTATE}

${BAND}

${PEN}

${EXTRUSION}

${MENISCUS}

${HATCH}

${SPACER}

${LIQUID_FILL}

${strike}

@vertex fn vertex(@location(0) model: vec4i, @builtin(instance_index) id: u32) -> Vertex {
  let v = vec3f(model.xyz) / ${SCALE}.;
  var trail = 0.;
  var edge = -1.;
  var p = v;
  var local = v.xy;
  var origin = vec2f(${SPAN / 2}., pose.origin);
  let depth = select(0., -v.z / 6.5, model.w != 0);
  if (model.w == 0) {
    if (id > 0u) { trail = (${TRAIL_COUNT + 1}. - f32(id)) / ${TRAIL_COUNT}.; }
    let distance = pose.travel % pose.height - trail * pose.tail;
    origin.y -= select(distance, distance - pose.height, distance > pose.origin);
  } else {
    let is_spacer = id >= 2u;
    let wing = disc(v, 2. * f32(id & 1u) - 1., is_spacer);
    edge = max(0., wing.w);
    local = basis * wing.xy;
    let sep = select(vec2f(0.), vec2f(-5.8, -10.5) * pose.spacer.x, is_spacer);
    let yz = rotate(wing.yz + sep, pose.tilt);
    p = vec3f(basis * vec2f(wing.x, yz.x), yz.y);
    trail = select(0., -1., is_spacer);
  }
  let side = rotate(p.xz, -pose.yaw * pose.idle);
  let up = rotate(vec2f(p.y, side.y), pose.pitch * pose.idle);
  p = vec3f(side.x, up);
  let w = 1. - p.z / 210. * (1. - pose.idle);
  var pos = (p.xy - 0.7 * pose.kick) * pose.zoom;
  if (pose.height > ${SPAN}.) { pos = (basis * pos).yx; }
  let xy = (pos + origin * w) * 2. / vec2f(${SPAN}, pose.height) - w;
  let z = select(0.46 - p.z / 200., (0.87 + 0.12 * trail) * w, trail > 0.);
  return Vertex(vec4f(xy, z, w), p, local, trail, edge, depth);
}

${material}
`

import { vec3 } from '../../wgpu/draft/_.js'
import {
  GLINT_TINT,
  HATCH_PITCH,
  HATCH_WEIGHT,
  INK,
  LINE_GUIDE,
  LINE_INNER,
  LINE_OUTER,
  LINE_RIB,
  LINE_WALL,
  PAPER,
  RED_DARK,
  RED_LIGHT,
  RED_SHEEN,
  RIM,
  SPACER_RIM,
  SPACER_TINT
} from './const.js'

const INK_V = vec3(INK),
  PAPER_V = vec3(PAPER),
  RIM_V = vec3(RIM),
  SPACER_V = vec3(SPACER_TINT),
  SPACER_RIM_V = vec3(SPACER_RIM)

export default /* wgsl */ `
fn afterimage(d: f32, age: f32) -> vec4f {
  let wake = band(d, 12. - 9. * age);
  let fade = smoothstep(0., 28., pose.tail) * (1. - 0.94 * age);
  let alpha = fade * (0.04 + 0.32 * wake + 0.28 * band(d - 7.2, 0.6));
  let glow = band(d, 1.3) * (1. - age);
  return vec4f(1, 0.06 + 0.74 * glow, 0.08 + 0.42 * glow, 1) * alpha;
}

@fragment fn fragment(v: Vertex) -> @location(0) vec4f {
  let p = v.world;
  let face = cross(dpdy(p), dpdx(p));
  let axis = basis * v.local;
  let dpx = dpdx(axis);
  let dpy = dpdy(axis);
  if (v.trail > 0.) { return afterimage(abs(axis.y), v.trail); }
  let dp = axis - vec2f(centre.x, 0.);
  let rad = length(dp);
  let aa = max(0.08, 0.7 * (abs(dpx.x) + abs(dpy.x)));
  if (v.trail < 0.) {
    let t = saturate(0.5 + (dp.x - dp.y) / 54.);
    let ceramic = spacerColor(${SPACER_V}, t, smoothstep(0.04, 0.14, v.depth));
    let rim_wire = pen(rad - 26.2, ${LINE_OUTER}, aa) * (1. - smoothstep(0.06, 0.18, v.depth)) * 0.65;
    let sflow = pose.spacer.y;
    let sdist = -29. + 58. * sflow + 1.4 * meniscus(dp * 0.45, sflow) - dot(dp, vec2f(0.7071, 0.7071));
    return liquidFill(ceramic, ${SPACER_RIM_V}, ${INK_V}, rim_wire, sdist, sflow, aa)
      * smoothstep(0., 0.35, pose.spacer.x);
  }
  let blade = v.cut < 0.;
  var solid = vec3f(0.);
  if (blade || pose.draft.w > 0.) {
    let uv = v.local / 32.;
    let eye = normalize(vec3f(0, 0, 210) - p);
    let n = normalize(normalize(face) + vec3f(uv * select(0.17, 0.055, blade), 0));
    let r = reflect(-eye, n);
    let diffuse = dot(n, normalize(vec3f(-0.55, 0.8, 0.65)));
    let edge = pow(1. - saturate(dot(n, eye)), 2.);
    let shade = 0.4 + 0.46 * diffuse + dot(uv, vec2f(-0.11, 0.24));
    var red = mix(${vec3(RED_DARK)}, ${vec3(RED_LIGHT)}, smoothstep(0., 0.76, shade));
    red += ${vec3(RED_SHEEN)} * smoothstep(0.63, 1., shade);

    let gloss = r.y - 0.64 * r.x + p.y * 0.014;
    let glint = 0.23 * band(gloss - 1.11, 0.4) + 0.28 * band(gloss - 1.29, 0.07);
    let rim = band(r.x + 0.6 * r.y + 0.92, 0.19);
    let seam = select(length(v.local - 2.) - 26.4, axis.y, blade);
    let cut = band(v.cut - 0.5, 0.88) * smoothstep(-0.07, 0.03, pose.strike);
    let slice = band(axis.x - 19. + 166. * pose.strike, 22.);
    let sweep = axis.x + 54. - 94. * smoothstep(0.32, 1.29, pose.strike);
    let gleam = band(seam, 0.54) * (0.24 + 0.76 * band(sweep, 14.));
    let shine = glint + gleam + 0.3 * rim + 0.19 * edge
      + cut * (0.16 + 0.9 * slice) + 0.16 * band(sweep + r.x * 8., 12.);
    solid = red + ${vec3(GLINT_TINT)} * shine;
  }
  if (blade || pose.draft.w >= 1.) { return vec4f(solid, 1.); }
  // Disc-centred drafting space aligned with the diagonal cut axis.
  let turn = clockTurn(dp, 0.125);
  let outer = pen(rad - 26.2, ${LINE_OUTER}, aa) * step(turn, pose.draft.x) * smoothstep(0., 0.04, pose.draft.x);
  let inner = pen(rad - 23.6, ${LINE_INNER}, aa) * step(0.42, fract(turn * 48.)) * step(turn, smoothstep(0.18, 1., pose.draft.x)) * 0.45;
  let guide = pen(dp.y, ${LINE_GUIDE}, aa) * step(0.45, fract(abs(dp.x) / 2.6)) * step(abs(dp.x), 26. * smoothstep(0.22, 0.95, pose.draft.x)) * 0.55;
  let plan_wire = max(outer, max(inner, guide)) * (1. - smoothstep(0.06, 0.18, v.depth));
  let rib = pen((fract(turn * 16. + 0.5) - 0.5) * 6., ${LINE_RIB}, 0.08) * 0.72;
  let wall_wire = max(max(pen(v.depth, ${LINE_WALL}, 0.04), pen(1. - v.depth, ${LINE_WALL}, 0.04) * 0.85), rib)
    * smoothstep(0., 0.18, pose.draft.z) * smoothstep(0.02, 0.12, v.depth);
  let wire = max(plan_wire, wall_wire);
  let hn = hatchNormal(false);
  let pitch = ${HATCH_PITCH};
  let row = dot(dp, hn) / pitch;
  let h_aa = (abs(dot(hn, dpx)) + abs(dot(hn, dpy))) / pitch;
  let sweep_u = (dot(dp, vec2f(0.7071, -0.7071)) + 27.) / 54.;
  let mask_in = smoothstep(0., 0.08, pose.draft.y * 1.08 - sweep_u) * step(rad, 25.8) * (1. - smoothstep(0.04, 0.12, v.depth));
  let h_mask = hatchLine(row, h_aa, ${HATCH_WEIGHT}) * mask_in * 0.85;
  let flow = pose.draft.w;
  let front_pos = -29. + 58. * flow + 1.4 * meniscus(dp * 0.45, flow);
  let liquid_dist = front_pos - dot(dp, vec2f(0.7071, 0.7071));
  let draft_alpha = max(wire, max(h_mask, mask_in));
  let draft_col = mix(${PAPER_V}, ${INK_V}, clamp(max(wire, h_mask), 0., 1.));
  return liquidFill(solid, ${RIM_V}, draft_col, draft_alpha, liquid_dist, flow, aa);
}
`
